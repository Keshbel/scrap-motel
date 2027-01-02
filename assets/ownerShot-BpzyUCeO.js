import{C as E,z as D,G as F,ah as A,aL as O,p as v,N as R,P as y,M as h,ac as U,d as T}from"./AudioSynth-CPa6-3b0.js";import{c as _,a as G,m as q}from"./kitchen-BSBz9PL_.js";import"./locale-CgdvcXRp.js";import"./preload-helper-B5U0W3t5.js";import"./saveGame-Dfd4U5EJ.js";const B=`M0 379 Q61 351 111 307 L119 281 L100 256 L69 237
 Q58 223 42 218 Q22 207 25 184 L21 189 L26 169 L21 180
 Q23 164 37 147 Q48 116 69 102 Q57 103 51 115 Q56 98 88 87
 Q101 75 119 77 L154 88 Q164 92 163 103 Q192 101 195 119 L184 114
 Q202 130 201 161 L194 155 L207 216 L219 222
 Q240 161 279 158 Q312 141 401 215 Q437 221 456 253 L468 260
 L468 470 H0 Z`,W=`M19 421 L36 400 L44 393 Q8 308 24 263 Q13 248 45 212
 Q90 115 131 117 L143 119 Q124 88 146 55 L139 62 Q160 21 199 21
 Q219 1 239 22 Q261 25 262 45 Q280 51 275 70 L266 61
 Q278 84 274 126 Q308 104 350 132 L396 137 Q409 126 444 136
 Q470 130 485 142 L503 142 Q521 130 528 103 L542 81 Q565 60 561 82
 L544 104 L541 117 L568 85 Q604 58 598 81 L566 108 L560 119
 L581 102 L608 94 Q626 95 612 107 L587 113 L568 130 L610 130
 Q629 135 611 143 L575 145 Q549 174 538 178 L508 184
 Q476 220 438 216 L474 258 Q545 191 573 196 Q608 191 663 288
 Q676 289 701 338 L706 364 Q744 393 797 396 Q830 398 826 420
 L741 433 Q739 448 660 440 L836 470 H111 Q178 442 252 416
 L201 406 L118 257 L104 268 Q108 277 99 288 Q96 334 104 344
 L94 360 L94 387 L144 401 Q174 414 155 415 L138 412 L143 424
 L132 427 L115 410 L115 429 L104 432 L94 414 L80 416 L76 431
 L65 431 L62 416 L43 427 Z
 M323 246 L323 225 L337 220 Z`,Z=`M202 417 Q230 366 263 329 L316 251 L357 208
 Q399 166 446 218 L474 258 Q545 191 573 196 Q608 191 663 288
 L836 349 V471 H101 Z`;function C(e){const o=document.createElement("canvas");o.width=e?1672:936,o.height=941;const c=o.getContext("2d");c.scale(2,2),c.fillStyle="white",c.fill(new Path2D(e?W:B),"evenodd"),e&&(c.globalCompositeOperation="source-atop",c.fillStyle="red",c.fill(new Path2D(Z)));const r=new E(o);return r.flipY=!1,r}const P=`
varying vec2 suv;
varying vec3 seatPoint;
uniform bool recoil,legs;
uniform float time,aspect;
uniform sampler2D relief;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float zone(vec2 p,vec2 c,vec2 r){
  return 1.-smoothstep(.48,1.,length((p-c)/r));
}
void main(){
 vec2 size=vec2(recoil?836.:468.,470.5);
 vec2 tex=vec2(uv.x,1.-uv.y);
 vec2 p=tex*size;
 suv=p*2.;
 float depth=texture2D(relief,tex).b*79.;
 vec2 center=recoil?vec2(418.,209.):vec2(234.,224.);
 float focal=recoil?1080.:690.;
 vec3 joint=vec3(center+(p-center)*(1.-depth/focal),depth);
 float breath=sin(3.141593*time);
 float lift=smoothstep(recoil?.015:.105,.48,time);
 float hit=smoothstep(.68,.85,time)-.34*smoothstep(.85,1.,time);
 float brace=smoothstep(.31,.82,time);
 float head;
 if(legs){
   joint.y-=zone(p,vec2(395.,237.),vec2(124.,91.))*11.*breath;
   joint.y-=zone(p,vec2(561.,241.),vec2(104.,98.))*5.*brace;
 }else if(recoil){
   // Fingers brace against the bedding before the shoulder takes the impact.
   float planted=zone(p,vec2(82.,407.),vec2(85.,75.));
   float load=smoothstep(.08,.38,time)+.58*hit;
   joint.x+=planted*(-8.*load+(p.x-82.)*.093*lift);
   joint.y+=planted*(5.2*load+.07*(p.y-399.)*lift);
   float upper=1.-smoothstep(192.,413.,p.y);
   float torso=mix(upper,1.,smoothstep(278.,362.,p.x));
   float arm=smoothstep(278.,362.,p.x);
   float wrist=smoothstep(449.,504.,p.x)*arm;
   float forearm=smoothstep(355.,422.,p.x)*arm;
   float push=1.-smoothstep(.0,.45,time);
   float flinch=smoothstep(.31,.67,time);
   // Last two fingers unfold after the index. The thumb opposes the palm.
   float spread=smoothstep(.13,.41,time)-.68*flinch;
   float curl=smoothstep(.34,.72,time+.0014*(p.y-110.));
   joint.x-=arm*zone(p,vec2(575.,130.),vec2(70.,74.))*17.*curl;
   float tips=smoothstep(551.,604.,p.x)*arm;
   joint.y+=tips*(p.y-104.)*.29*(spread-.77);
   joint.x-=tips*(1.-spread)*6.;
   joint.xy+=vec2(-4.,5.)*zone(p,vec2(500.,168.),vec2(18.,19.))*spread;
   joint.xy=vec2(475.,164.)+turn(wrist*(.18*push-.29*flinch))*(joint.xy-vec2(475.,164.));
   joint.yz=vec2(166.,49.)+turn(forearm*(.23*push-.17*lift))*(joint.yz-vec2(166.,49.));
   joint.xy=vec2(306.,155.)+turn(arm*(.18*push-.072*flinch))*(joint.xy-vec2(306.,155.));
   joint.z+=arm*(38.*lift-16.*flinch);
   // Bend the elbow in depth, drawing the palm back toward the brow.
   joint.x-=forearm*(46.*flinch+30.*hit);
   joint.y-=forearm*22.*flinch;
   joint.xy=vec2(209.,375.)+turn(torso*(.077*push-.049*flinch))*(joint.xy-vec2(209.,375.));
   joint.y+=torso*(18.*push+7.*flinch+26.*hit);
   joint.x-=torso*(11.*flinch+17.*hit);
   head=zone(p,vec2(211.,94.),vec2(116.,130.));
   joint.xy=vec2(215.,158.)+turn(head*(-.102*lift+.185*flinch))*(joint.xy-vec2(215.,158.));
   joint.x+=zone(p,vec2(173.,247.),vec2(100.,132.))*7.*breath;
 }else{
   head=zone(p,vec2(128.,166.),vec2(131.,146.));
   float grip=zone(p,vec2(201.,314.),vec2(149.,93.));
   float shoulder=zone(p,vec2(309.,236.),vec2(141.,139.));
   float catchUp=smoothstep(.23,.71,time);
   // Compress the fold under the fingertips, with a delayed little finger.
   float squeeze=smoothstep(.12,.46,time)-.27*brace;
   float pinch=smoothstep(.14,.46,time-.0026*(p.y-296.));
   joint.xy+=vec2(5.,3.)*zone(p,vec2(181.,323.),vec2(67.,60.))*pinch;
   joint.y-=zone(p,vec2(146.,369.),vec2(84.,40.))*7.*pinch;
   joint.xy+=vec2(3.,-4.)*zone(p,vec2(158.,320.),vec2(26.,38.))*squeeze;
   joint.xy+=vec2(-2.,-5.)*zone(p,vec2(193.,342.),vec2(30.,36.))*catchUp;
   joint.xy=vec2(144.,252.)+turn(head*(.101*lift-.034*brace))*(joint.xy-vec2(144.,252.));
   joint.xz=vec2(142.,53.)+turn(head*.18*lift)*(joint.xz-vec2(142.,53.));
   joint.y-=head*(13.*lift-3.*brace)+shoulder*(12.*catchUp+3.*breath);
   joint.xy+=vec2(-10.,-9.)*grip*catchUp;
   joint.z+=grip*7.*breath;
   joint.xy=vec2(208.,320.)+turn(grip*.067*catchUp)*(joint.xy-vec2(208.,320.));
 }
 seatPoint=vec3((joint.xy-center)*vec2(.002,-.002),joint.z*.002);
 float distanceToEye=focal-joint.z;
 float width=recoil?864.:459.;
 vec2 screen=(joint.xy-center)*vec2(2.,-3.555556)/width;
 screen/=vec2(max(1.,aspect),max(1.,1./aspect));
 gl_Position=vec4(screen*focal,0.,distanceToEye);
}`;function H(){return q(468,471,e=>{e(42,94,96,162,94,.01,.95),e(147,201,219,287,59,.068),e(114,140,147,193,68,.08,.54),e(132,161,152,195,61,.111,.62),e(152,226,162,241,26,.17,.89),e(156,169,174,187,14,.195,.92),e(316,202,420,290,61,.08,.58),e(462,318,319,316,52,.16,.58),e(254,311,319,322,40,.23,.49),e(194,298,246,316,32,.286,.61),e(157,309,204,290,19,.3,.81),e(164,325,209,297,18,.312,.8),e(183,337,215,315,17,.32,.88),e(194,353,215,329,12,.31,.81)})}function Y(){return q(836,471,e=>{e(203,128,240,336,108,.02,.69),e(132,106,65,247,53,.06),e(65,247,64,378,39,.11),e(65,388,96,405,31,.14,.56),e(35,418,137,414,16,.14),e(193,76,227,113,80,.11,.73),e(215,89,239,125,55,.15),e(248,95,260,113,15,.208),e(304,159,407,171,51,.054),e(404,171,490,163,39,.104),e(495,165,548,133,35,.177),e(511,167,498,178,13,.21);for(const[o,c,r,m]of[[520,125,553,80],[543,121,592,79],[560,126,611,99],[565,136,611,137]])e(o,c,r,m,10,.185);for(const o of[0,188])e(284+o,333,396+o,250,70,.15),e(396+o,250,501+o,365,73,.21),e(507+o,369,617+o,410,40,.215),e(607+o,412,648+o,418,29,.22);e(250,465,470,418,63,.29,.45)})}async function K(e){const o=new D,[c,r]=await Promise.all(["listen","recoil"].map(t=>o.loadAsync("./assets/kitchen/owner-"+t+".webp"))),m={listen:c,recoil:r},w=_(!1),L=new F;L.position.set(0,1.36,-3.99);const n=new A,f=new O(-1,1,1,-1,.1,12);f.position.z=2;const l={listen:H(),recoil:Y()},p={listen:C(!1),recoil:C(!0)},a={legs:{value:!1},cutout:{value:p.listen},...w.uniforms,relief:{value:l.listen},picture:{value:c},time:{value:0},recoil:{value:!1},aspect:{value:1}},k=new v({uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:P,fragmentShader:`
varying vec2 suv;
uniform float time;
uniform bool recoil,legs;
uniform sampler2D picture,cutout;
${R}
${G}
float blob(vec2 p,vec2 c,vec2 r,float soften){
 return 1.-smoothstep(1.-soften,1.,length((p-c)/r));
}
// Each corner and lid arc is registered to the original painted socket.
// The gaze moves only the iris and pupil, never the surrounding skin.
vec3 ownerEye(vec3 ink,vec2 p,vec4 corners,vec3 arc,vec4 iris,bool farSide){
 float x=(p.x-corners.x)/(corners.z-corners.x);
 if(x<=0.||x>=1.||abs(p.y-iris.y)>24.)return ink;
 float arch=4.*x*(1.-x);
 float mid=mix(corners.y,corners.w,x);
 float top=mid-arch*(arc.x+arc.y*(2.*x-1.));
 float bottom=mid+arch*arc.z;
 float delay=farSide?(recoil?.019:.036):0.;
 float fear=smoothstep(.02,.23,time)-smoothstep(.39,.61,time);
 // A sleepy half-opening precedes fixation. The lower lid tightens later,
 // once the sleeper has located the sound and is trying to see in the dark.
 float age=time-delay;
 float focus=smoothstep(.215,.432,age);
 float squint=smoothstep(.46,.79,age)-.28*smoothstep(.82,1.,age);
 float awake=.43*smoothstep(.024,.197,age)+.54*focus-.175*squint;
 float shut=recoil?smoothstep(.48,.614,age):1.-awake;
 float tension=recoil?1.-fear:1.-focus+.82*squint;
 float lower=bottom-arch*((recoil?2.7:1.55)*shut+1.91*tension);
 float upper=mix(top-arch*(recoil?2.45*fear:0.),lower,shut);
 float aa=recoil?1.14:.76;
 float mask=smoothstep(0.,.18,arch)*smoothstep(top-4.3,top-1.3,p.y)*
   (1.-smoothstep(bottom+.12,bottom+1.93,p.y));
 if(mask<=0.)return ink;

 // The first fixation overshoots a little, then compensates for the head turn.
 float lock=smoothstep(.174,.321,time);
 float correct=smoothstep(.388,.572,time);
 vec2 gaze=recoil?vec2(.115-.32*smoothstep(.13,.41,time),-.24*fear):
   vec2(-.57+.74*lock-.17*correct,.48-.58*lock+.14*correct);
 vec2 center=iris.xy+gaze*iris.zw;
 vec2 q=(p-center)/iris.zw;
 float r=length(q);
 float pupil=recoil?.48+.21*smoothstep(.11,.47,time):.647-.174*smoothstep(.38,.95,time);
 float soft=aa/iris.w;
 vec3 dark=farSide?vec3(.14,.059,.087):vec3(.068,.042,.109);
 vec3 sclera=farSide?vec3(1.,.747,.512):vec3(.641,.466,.473);
 float curve=smoothstep(-1.5,9.,p.y-upper)*(.81+.19*smoothstep(-1.,4.,lower-p.y));
 sclera=mix(dark,sclera,(.41+.59*arch)*curve);
 vec3 brown=farSide?vec3(.615,.31,.164):vec3(.374,.218,.221);
 float flecks=.043*sin(dot(q,vec2(23.,17.)))*sin(16.*q.y);
 vec3 pigment=mix(dark,brown,.49+.41*q.y+.14*q.x+flecks);
 pigment=mix(pigment,dark,smoothstep(.74,.98,r));
 pigment=mix(dark*.59,pigment,smoothstep(pupil-soft,pupil+soft,r));
 vec3 globe=mix(sclera,pigment,1.-smoothstep(1.-soft,1.+soft,r));
 // A small catchlight glides less than the pupil, behind both lids.
 vec2 glint=iris.xy+iris.zw*(gaze*.44+vec2(-.34,-.32));
 float wet=blob(p,glint,iris.zw*vec2(.282,.223),.82);
 float meniscus=(1.-smoothstep(.15,1.15,abs(p.y-lower+1.24)))*
   (1.-smoothstep(.03,.24,abs(x-.59)))*smoothstep(2.,6.,lower-upper);
 globe=mix(globe,vec3(1.,.903,.74),max(wet*(farSide?.97:.78),meniscus*.41));
 vec3 lidSkin=farSide?vec3(.833,.419,.253):vec3(.431,.221,.208);
 vec3 lid=mix(dark,lidSkin,.49+.51*arch);
 lid*=.8+.23*smoothstep(top,top+8.,p.y);
 lid=mix(lid,dark,.31*(1.-smoothstep(.2,2.,abs(p.y-top))));
 vec3 shade=mix(lid,globe,smoothstep(upper-aa,upper+aa,p.y));
 shade=mix(shade,lidSkin*.79,smoothstep(lower,lower+1.38,p.y));
 shade=mix(shade,dark,.81*(1.-smoothstep(.09,aa+.52,abs(p.y-lower))));
 float lash=1.-smoothstep(.63,1.26+aa,abs(p.y-upper));
 return mix(ink,mix(shade,dark,lash),mask);
}
void main(){
 vec2 p=suv;
 vec2 uv=p/(recoil?vec2(1672.,941.):vec2(936.,941.));
 vec4 matte=texture2D(cutout,uv);
 float coverage=matte.a*(legs?1.-matte.g:matte.g);
 if(coverage<.01)discard;
 vec2 st=vec2(uv.x,1.-uv.y);
 // Facial landmarks stay in bind space. Brows lead the eye opening,
 // the jaw follows the breath and tightens just before contact.
 vec2 mouth=recoil?vec2(515.,282.):vec2(351.,456.);
 vec2 eye=recoil?vec2(460.,198.):vec2(260.,369.);
 vec2 other=recoil?vec2(525.,185.):vec2(353.,333.);
 float gasp=smoothstep(.085,.38,time)-.85*smoothstep(.44,.8,time);
 float tension=smoothstep(.24,.56,time)-.24*smoothstep(.56,.91,time);
 float cheek=blob(p,mouth+vec2(-47.,-19.),vec2(56.,44.),.81);
 float throat=blob(p,mouth+vec2(-32.,62.),vec2(81.,58.),.79);
 float jaw=blob(p,mouth,vec2(68.,62.),.64)*smoothstep(-24.,14.,p.y-mouth.y);
 float brow=max(blob(p,eye-vec2(4.,29.),vec2(47.,21.),.72),blob(p,other-vec2(4.,28.),vec2(37.,18.),.67));
 vec2 expression=vec2(0.,jaw*(recoil?9.:4.)*gasp-brow*(recoil?7.:5.)*gasp);
 expression.y-=cheek*3.1*tension+throat*4.4*sin(time*5.2);
 expression.x+=brow*(p.x<.5*(eye.x+other.x)?2.4:-2.4)*tension;
 st-=expression*vec2(1.,-1.)/vec2(textureSize(picture,0));
 vec3 src=texture2D(picture,st).rgb;
 vec4 detail=texture2D(relief,vec2(st.x,1.-st.y));
 vec2 r=vec2(dot(p-vec2(293.,404.),vec2(.861,-.508)),dot(p-vec2(293.,404.),vec2(.508,.861)));
 float face=blob(r,vec2(0.),vec2(134.,177.),.15)*smoothstep(.0,.13,src.r-src.b+.045);
 float hand=max(blob(p,vec2(406.,631.),vec2(131.,88.),.19),blob(p,vec2(507.,634.),vec2(68.,61.),.18));
 float cloth=clamp((1.-face)*(1.-hand)*smoothstep(460.,585.,p.x)*smoothstep(.0,.085,src.r-src.b+.02)*detail.a,0.,1.);

 if(recoil){
   face=blob(p,vec2(463.,220.),vec2(107.,136.),.14);
   hand=max(blob(p,vec2(1100.,261.),vec2(163.,160.),.10),blob(p,vec2(180.,810.),vec2(167.,75.),.1));
   cloth=(1.-face)*(1.-hand)*smoothstep(.02,.13,src.r-src.b)*detail.a;
 }
 vec3 ink=inkFabric(picture,src,st,cloth);
 ink=inkFace(picture,ink,st,face);

 if(recoil){
    ink=ownerEye(ink,p,vec4(440.,206.,475.,198.5),vec3(12.4,2.,4.8),vec4(464.5,198.4,5.75,6.85),false);
    ink=ownerEye(ink,p,vec4(511.,188.,534.,185.5),vec3(9.6,2.4,6.3),vec4(526.3,186.5,4.9,6.1),true);
 }else{
    ink=ownerEye(ink,p,vec4(229.,385.,281.,364.),vec3(13.3,2.2,5.75),vec4(264.,366.,8.7,9.3),false);
    ink=ownerEye(ink,p,vec4(331.,342.5,369.5,333.),vec3(14.5,2.6,4.4),vec4(358.,331.,8.4,9.1),true);
 }
 vec3 ambient=lightCabinAt(ink,uv,picture,cloth,st,detail);
 vec3 cool=sRGBTransferEOTF(vec4(ink,1.)).rgb;
 vec2 off=(detail.rg*255.-128.)/125.;
 vec3 norm=normalize(vec3(off,sqrt(max(.075,1.-dot(off,off)))));
 // A passing shadow in the narrow gap between the door and the jamb.
 vec3 ray=normalize(vec3(.69,.17,.76));
 float level=dot(vec2(.392,.92),p-vec2(353.,333.))-.13*(detail.b-.47)*255.;
 float slit=1.-smoothstep(38.,62.,abs(level));
 float edge=p.x+.09*p.y+detail.b*43.;
 float occluder=244.+492.*smoothstep(-.19,1.31,time);
 float shadow=1.-smoothstep(24.,85.,abs(edge-occluder));
 float incident=smoothstep(-.48,.76,dot(ray,norm));
 float stream=(.10+.59*slit)*(.42+.58*incident)*(1.-.84*shadow);
 vec3 corridor=cool*vec3(1.,.72,.47)*stream;
 float grazed = 1.-smoothstep(8.,34.,abs(dot(vec2(.392,.92),p-vec2(389.,570.))-.22*(detail.b-.53)*255.));
 float bounce=blob(p,vec2(386.,573.),vec2(128.,100.),.69)*grazed*incident;
 float interrupted=1.-smoothstep(22.,91.,abs(edge-occluder+39.));
 corridor+=cool*vec3(.195,.126,.066)*bounce*(1.-.94*interrupted);

 if(recoil){
   float blocked=smoothstep(1510.,1860.,p.x+smoothstep(.31,.94,time)*1870.+.23*p.y-110.*detail.b);
   corridor=cool*vec3(.71,.54,.39)*(.21+.60*incident)*(1.-blocked);
   ambient*=1.-.85*blocked;
 }
 vec3 lit=ambient*mix(.72,1.00,lampPower)+corridor;
 if(!recoil){
   float creases=sin(.092*p.x+.13*p.y)*blob(p,vec2(310.,706.),vec2(116.,56.),.91);
   lit*=1.+.129*creases*smoothstep(.15,.55,time);
 }
 gl_FragColor=sRGBTransferOETF(vec4(lit,coverage));
}`}),j=new y(2,2,224,144),d=new h(j,new v({vertexShader:P,fragmentShader:k.fragmentShader,uniforms:{...a,legs:{value:!0}},transparent:!0,depthTest:!1,depthWrite:!1}));d.renderOrder=1,n.add(new h(j,k),d);const Q=new h(new y(2,2),new v({uniforms:{aspect:a.aspect,recoil:a.recoil,time:a.time},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 screen;
      void main(){screen=position.xy;gl_Position=vec4(screen,0.,1.);}`,fragmentShader:`varying vec2 screen; uniform float aspect,time;uniform bool recoil;
      float shade(vec2 d,vec2 r){return 1.-smoothstep(.15,1.,length(d/r));}
      void main(){
        vec2 p=screen*vec2(max(1.,aspect),-max(1.,1./aspect))*vec2(.5,.28125);
        float a;
        if(recoil){
          p=p*864.+vec2(418.,209.);
          float load=smoothstep(.08,.38,time);
          a=max(shade(p-vec2(82.-8.*load,421.+5.*load),vec2(108.,27.)),shade(p-vec2(272.,403.),vec2(161.,51.)));
          a=max(a,shade(p-vec2(698.,421.),vec2(170.,54.)));
          a=max(a,smoothstep(1530.,1830.,p.x*2.+1870.*smoothstep(.31,.94,time)+p.y*.45));
        }else{
          p=p*459.+vec2(234.,224.);
          a=shade(p-vec2(112.,226.),vec2(116.,93.))*(1.-.39*smoothstep(.1,.55,time));
        }
        gl_FragColor=vec4(.008,.006,.02,.78*a);
      }`}));Q.renderOrder=-1,n.add(Q);const z=new h(new y(2,2),new v({uniforms:{aspect:a.aspect},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 screen;
      void main(){screen=position.xy;gl_Position=vec4(screen,0.,1.);}`,fragmentShader:`uniform float aspect; varying vec2 screen;
      void main(){
        vec2 p=abs(screen)*vec2(max(1.,aspect),max(1.,1./aspect));
        if(max(p.x,p.y)<1.)discard;
        gl_FragColor=vec4(0.,0.,0.,1.);
      }`}));z.renderOrder=2,n.add(z),await e.compileAsync(n,f);for(const t of[c,r,l.listen,l.recoil,p.listen,p.recoil])e.initTexture(t);const S=new U,u=[];return{stage(t,s,x,b){S.copy(t,!1);const i=x==="recoil";t.position.copy(i?s(-1.28,1.74):s(-1.53,2.87)).setY(i?1.51:1.34),t.lookAt((i?s(-1.28,3.98):s(-1.64,3.96)).setY(i?1.15:1.05));const M=T.degToRad((i?33:32)/2);if(t.fov=2*T.radToDeg(Math.atan(Math.tan(M)/Math.min(1,t.aspect*9/16))),t.updateProjectionMatrix(),i)for(const g of b)g.visible&&(u.push(g),g.visible=!1)},restore(t){t.copy(S,!1);for(const s of u)s.visible=!0;u.length=0},draw(t,s,x){w.lamp(L,s),a.picture.value=m[t.pose],a.cutout.value=p[t.pose],a.relief.value=l[t.pose],a.recoil.value=t.pose==="recoil",d.visible=a.recoil.value,a.time.value=t.progress,a.aspect.value=x*9/16;const b=e.autoClear;e.autoClear=!1;try{e.render(n,f)}finally{e.autoClear=b}}}}export{K as ownerShot};
