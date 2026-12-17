import {resolve3D} from '../../mini/characters.js'

// Garment boundaries use the unposed VRoid coordinates, in metres.
export function menswear(kit){
 const {top,bottom}=resolve3D(kit)
 return `
 float heat=0.;
 vec3 skin=vec3(.99,.627,.462);
 vec3 ink=vec3(.013,.014,.049),navy=vec3(.036,.031,.108);
 vec3 teal=vec3(.023,.73,.68),coral=vec3(.95,.071,.15);
 vec3 milk=vec3(.91,.88,1.),iris=vec3(.22,.145,.382);
 vec3 base=navy;
 if(y>1.373 || (x>.544&&y>1.2))return skin;
 if(y<.997){
   vec3 cloth=${bottom.cloth};
   base=cloth;
   float rail=x-.095-.041*smoothstep(.45,.87,y);
   if(rail>0.)base=mix(cloth,ink,.48);
   float stripe=y-.8-.97*(x-.105);
   if(x>.079&&stripe>0.&&stripe<.04)base=${bottom.stripe};
   if(x>.099&&stripe<-.009&&stripe>-.022)base=${bottom.edge};
   if(y>.94||y<.216)base=mix(cloth,ink,.44);
   if(y<.174)base=milk;
 }else{
   vec3 cloth=${top.cloth};
   vec3 line=${top.line};
   base=cloth;
   if(x>.239){
     base=${top.sleeve};
     if(x<.252)base=ink;
     if(x>.491)base=rest.x>0.?teal:ink;
     if(x>.499&&x<.506)base=rest.x>0.?milk:navy;
     if(rest.x<0.&&x>.502&&x<.53&&abs(z+.02)<.014&&y>1.30)base=teal;
   }else{
     float collar=y-1.318-.029*pow(min(1.,x/.059),2.)-.01*smoothstep(-.05,.03,z);
     if(x<.065&&collar>-.009)base=mix(ink,skin,smoothstep(-.001,.001,collar));
     float seam=.066+.088*(1.-smoothstep(1.213,1.36,y));
     if(x>seam&&x<.225)base=mix(cloth,ink,.44);
     if(y>1.226)base=mix(base,line,band(x-seam,.0033));
     if(y>1.256&&x>.16)base=mix(base,line,band(z+.012,.007));
     if(y<1.033)base=mix(cloth,ink,.53);
     if(y<1.213&&y>1.034){
       float edge=x-.077-.034*smoothstep(1.057,1.184,y);
       if(edge>0.)base=mix(cloth,ink,.55);
       base=mix(base,line,band(edge,.003));
     }
     if(rest.x<0.&&z<-.039){
       vec2 b=vec2(x-.05,y-1.258);
       float u=b.x-.52*b.y;
       if((b.y>-.002&&b.y<.022&&u>-.012&&u<.003)||
          (b.y<=.003&&b.y>-.023&&u>-.003+.09*b.y&&u<.014+.74*b.y))base=${top.badge};
     }
   }
 }
 `
}
