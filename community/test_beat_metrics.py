from datetime import datetime, timedelta
import json
from pathlib import Path
import sqlite3
import tempfile
import unittest

from community import beat_metrics as stats


class TestBeat(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.db = Path(tmp.name)/'beat.sqlite'
        self.now = datetime(2026,12,26,23,58,tzinfo=stats.ZONE)
        stats.initialize(self.db,self.now)

    def event(self,s,p='e',track='skyline',source='xhs',done=False,at=None):
        return dict(player=p*32,session=s*32,track=track,source=source,
                    started=int((at or self.now).timestamp()),
                    action='beat_finish' if done else 'beat_start')

    def test_retry_and_cross_day(self):
        tomorrow=self.now+timedelta(minutes=4)
        stats.record(self.db,self.event('1',done=True),tomorrow)
        for _ in range(3):
            stats.record(self.db,self.event('1'),tomorrow)
            stats.record(self.db,self.event('1',done=True),tomorrow)
        stats.record(self.db,self.event('2',at=tomorrow,source='x'),tomorrow)
        d1,d2=stats.report(self.db,tomorrow)['days']
        self.assertEqual([d1[k] for k in ('plays','finishes','finished_players','repeat_players')],[1,1,1,0])
        self.assertEqual(d2['returning_players'],1)
        self.assertEqual(d2['pairs'][0]['returning_players'],1)
        self.assertEqual(d2['finishes'],0)

    def test_pulse_tracks(self):
        tracks=['lift','quad','quad-9','quad-18','quad-27']
        for i,track in enumerate(tracks):
            e=self.event(str(i),track=track,source='github')
            stats.record(self.db,e,self.now)
            if i:
                stats.record(self.db,dict(e,action='beat_finish'),self.now)
        d=stats.report(self.db,self.now)['days'][-1]
        self.assertEqual([d[k] for k in ('players','plays','finishes','repeat_players')],[1,5,4,1])
        self.assertEqual({p['track'] for p in d['pairs']},set(tracks))
        with self.assertRaises(ValueError):
            stats.record(self.db,self.event('6',track='quad-45'),self.now)

    def test_people_and_sessions(self):
        for e in [self.event('1'),self.event('2',done=True),self.event('3','b','auto','direct'),
                  self.event('4','e','flare-2','youtube',True),self.event('5','c','skyline','xhs')]:
            stats.record(self.db,e,self.now)
        raw=stats.report(self.db,self.now)
        d=raw['days'][0]
        self.assertEqual([d[k] for k in ('players','plays','finished_players','finishes','repeat_players')],[3,5,1,2,1])
        pair=next(r for r in d['pairs'] if r['track']=='skyline')
        self.assertEqual([pair[k] for k in ('players','plays','finished_players','repeat_players')],[2,3,1,1])
        self.assertNotIn('e'*32,json.dumps(raw))
        self.assertNotIn(b'e'*32,self.db.read_bytes())

    def test_retention(self):
        for i in (0,30,61,120):
            t=self.now+timedelta(days=i)
            stats.record(self.db,self.event(str(i//30),at=t),t)
            r=stats.report(self.db,t)['days']
            self.assertEqual(r[-1]['returning_players'],int(i==30))
        self.assertEqual(len(r),90)
        self.assertEqual(sum(row['plays'] for row in r),2)

    def test_reject(self):
        for extra in [dict(source='my personal blog'),dict(track='name.mp3'),dict(player='bad'),
                      dict(action='fake'),dict(track=['skyline']),dict(started=True),dict(name='bad')]:
            with self.assertRaises(ValueError):
                stats.record(self.db,dict(self.event('2'),**extra),self.now)
        self.assertEqual(stats.report(self.db,self.now)['days'][0]['plays'],0)


if __name__=='__main__':
    unittest.main()
