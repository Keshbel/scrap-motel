import{a as Ue,b as Se,be as We,p as Ve,D as _e,M as Ae,V as me,d as ge,P as Le,e as Ge,bf as Ze,C as Je,aX as Ne,ac as Re,ah as Ie,w as Qe,t as He,j as $e,G as Ke}from"./AudioSynth-CPa6-3b0.js";import{t as et,s as Ye,g as tt}from"./doorTrial-BQDPedsb.js";import{wristSnare as ot}from"./wristSnare-DGOowBIy.js";import{d as Be,e as st,f as at,g as nt,h as rt,i as lt}from"./kitchen-BSBz9PL_.js";import"./locale-CgdvcXRp.js";import"./swallowing-D7NZV3U9.js";import"./preload-helper-B5U0W3t5.js";import"./saveGame-Dfd4U5EJ.js";function it(T,f,V,ie){const A=new Ue,ne=new Se(new Float32Array(5824*3),3).setUsage(We),I=new Se(new Float32Array(ne.count*3),3),ve=[],{sin:Q,cos:q,PI:J}=Math,{smoothstep:P,lerp:e}=ge,te=Array.from({length:32},(W,k)=>{const M=k<16?1:-1,x=d=>.5+.5*Q(78.13*k+13.8*d+(ie?2:0)+Q(k*7+d)*5),F=8+k%16*10.15+1.3*x(1)+(M<0?2:0),X=(12+16*x(2)+7*x(3))*(M>0?1:.97),_=2.44+1.8*x(4),N=x(5)>.84;for(let d=0;d<=12;d++)for(let le=0;le<14;le++){const $=k*182+d*14+le,fe=k*182+d*14+(le+1)%14;I.setXYZ($,d/12,M,x(6)),d<12&&ve.push($,fe,fe+14,$,fe+14,$+14)}return{side:M,x:F,length:X,width:_,chipped:N,lean:x(7)-.5,curl:x(8),depth:x(9)}});A.setAttribute("position",ne),A.setAttribute("detail",I),A.setIndex(ve);const pe=30,oe=new Ue,L=new Se(new Float32Array(pe*182*3),3).setUsage(We),b=new Se(new Float32Array(L.count*3),3),ae=Array.from({length:pe},(W,k)=>{const M=k+(k>=15?1:0),{side:x,x:F,curl:X,depth:_}=te[M];for(let N=0;N<=12;N++)for(let d=0;d<14;d++)b.setXYZ(k*182+N*14+d,N/12,2*x,_);return{side:x,x:e(F,te[M+1].x,.5),curl:X,depth:_,a:M}});oe.setAttribute("position",L),oe.setAttribute("detail",b),oe.setIndex(ve.slice(0,pe*12*14*6));const ee=12,E=8,v=15*ee+1,j=new Ue,O=new Se(new Float32Array(v*(E+1)*6),3).setUsage(We),m=new Se(new Float32Array(O.count*3),3),c=[];for(let W=0;W<2;W++)for(let k=0;k<=E;k++)for(let M=0;M<v;M++){const x=(W*(E+1)+k)*v+M;m.setXYZ(x,k/E,W?-1:1,M/ee),M+1<v&&k<E&&c.push(x,x+1,x+v,x+1,x+v+1,x+v)}j.setAttribute("position",O),j.setAttribute("detail",m),j.setIndex(c);for(const W of[T,f])for(const k of[!1,!0]){const M=W===f,x=new Ve({uniforms:T.material.uniforms,side:_e,transparent:M||!k,depthTest:!M,depthWrite:!M,defines:{...M?{BITE:1}:{},...k?{GUM:1}:{}},vertexShader:`
        attribute vec3 detail;
        varying vec3 d,N,V;
        void main(){
          d=detail;
          N=normalMatrix*normal;
          vec4 p=modelViewMatrix*vec4(position,1.);
          V=-p.xyz;
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        varying vec3 d,N,V;
        uniform vec3 bulb;
        uniform float light,through,entry;
        void main(){
          vec3 n=normalize(N),v=normalize(V);
          if(dot(n,v)<0.)n=-n;
          vec3 l=normalize(vec3(-.63+bulb.x,.42,.8));
          float facing=max(0.,dot(n,v)),key=dot(n,l);
          float h=d.x;
          float opacity=1.;
          #ifdef GUM
          float lobe=sin(d.z*3.141593);
          float vein=sin(d.z*27.+h*3.+1.8*sin(d.z*11.));
          float edge=smoothstep(.0,.32,h)*(1.-smoothstep(.72,1.,h));
          vec3 col=mix(vec3(.188,.019,.046),vec3(.69,.172,.137),
            edge*(.34+.44*max(0.,key)+.17*lobe*lobe+.05*vein));
          col+=vec3(.72,.41,.29)*pow(max(0.,dot(n,normalize(l+v))),12.)*edge;
          col+=vec3(.17,.057,.032)*edge*smoothstep(.73,.99,vein)*lobe*lobe;
          float crest=h-.52-.12*vein;
          col+=vec3(.34,.14,.08)*exp(-92.*crest*crest)*lobe*lobe*(.47+.53*max(key,0.));
          #else
          // Keep the near enamel only. The opposite banks have opposite winding.
          if(gl_FrontFacing!=(d.y>0.))discard;
          vec3 enamel=mix(vec3(.33,.072,.062),vec3(1.,.839,.621),smoothstep(.06,.68,h+.1*d.z));
          float ramp=.31+.17*smoothstep(-.2,.19,key)+.36*smoothstep(.22,.52,key)+.22*max(0.,key);
          vec3 col=enamel*ramp+vec3(.11,.062,.105)*max(0.,-n.x)*h;
          float wet=pow(max(0.,dot(n,normalize(l+v))),32.);
          col*=d.y<0. ? vec3(.83,.74,.72) : vec3(1.13,1.08,1.04);
          col+=vec3(.66,.62,.49)*wet*smoothstep(.14,.37,h);
          col=mix(vec3(.084,.014,.035),col,smoothstep(.07,.39,facing)*smoothstep(.04,.26,h));
          // A warm transmitted band below the thin, more transparent edge.
          float thin=smoothstep(.28,.86,h)*(.70+.30*facing);
          float glow=thin*(.57+.43*max(0.,-key));
          col+=vec3(.82,.545,.305)*glow;
          col+=vec3(.315,.218,.14)*smoothstep(.24,.54,h)*(1.-smoothstep(.59,.88,h));
          if(abs(d.y)>1.5)col*=vec3(.69,.52,.49);
          opacity=1.-thin*(.92-.35*wet);
          #endif
          #ifdef BITE
          gl_FragColor=vec4(col*mix(vec3(.39,.49,.68),vec3(.9,.85,.85),light),opacity*(d.y>0.?1.:entry)*(1.-through));
          #else
          gl_FragColor=vec4(sRGBTransferEOTF(vec4(col,1.)).rgb*mix(vec3(.16,.27,.46),vec3(.79,.71,.72),light),opacity);
          #endif
        }`});x.forceSinglePass=!0;const F=new Ae(k?j:A,x);if(F.name=k?"Gingiva":"FrontFangs",F.frustumCulled=!1,F.renderOrder=M?k?3:2:0,!k){const X=M?x:x.clone();X.uniforms=x.uniforms,X.depthTest=X.depthWrite=!1,X.forceSinglePass=!0;const _=new Ae(oe,X);_.name="RearFangs",_.frustumCulled=!1,_.renderOrder=M?1:-1,W.add(_)}W.add(F)}const{widthSegments:u,heightSegments:t}=T.geometry.parameters,{drawing:D,position:se}=T.geometry.attributes,z=new me,G=new me,U=new me,H=te.map(()=>({root:0,len:0,growth:0}));let C=0;function re(W,k,M){for(D.getX(C)>W&&(C=0);C<u-1&&D.getX(C+1)<W;)C++;const x=(W-D.getX(C))/(D.getX(C+1)-D.getX(C)),F=e(D.getZ(C),D.getZ(C+1),x),X=t*ge.clamp(M/Math.max(1,2*F),0,.95),_=k>0?X:t-X,N=Math.min(t-1,Math.floor(_)),d=C+N*(u+1);z.fromBufferAttribute(se,d).lerp(G.fromBufferAttribute(se,d+1),x),U.fromBufferAttribute(se,d+u+1).lerp(G.fromBufferAttribute(se,d+u+2),x),z.lerp(U,_-N)}return(W,k)=>{const M=k%8,x=P(M,2.89,3.1)*(1-P(M,4.67,4.92));te.forEach(({x:F,side:X,length:_,width:N,chipped:d,lean:le,curl:$,depth:fe},ue)=>{for(C=0;C<u-1&&D.getX(C+1)<F;)C++;const n=(F-D.getX(C))/(D.getX(C+1)-D.getX(C)),p=e(D.getZ(C),D.getZ(C+1),n),i=P(p,5,21)*P(W,.08,.54),o=3.8+1.4*Q(.091*F+X),r=x*(1-P(Math.abs(F-80),33,53)),s=ie&&X>0?1-P(Math.abs(F-39),2,11):0,S=_*(d?.61:1)*(1-.54*s),h=i*e(S,Math.min(S,Math.max(1,(.38+.15*$)*p-o)),r);H[ue].root=o,H[ue].len=h,H[ue].growth=i;for(let a=0;a<=12;a++){const w=a/12;re(F,X,o+w*h-1.6*i*(1-P(w,0,.24)));const g=N*i*(a===0||a===12?0:Math.pow(1-w,d?.23:.61)*(1+.17*Q(w*6))),y=i*(X*(2+5*$)*w*w+le*w*8-4*s*w),Y=i*(-4+P(w,0,.24)*7+(4+fe*7)*Q(J*w)-fe*6*w*w);for(let Z=0;Z<14;Z++){const de=2*J*Z/14+X*w*.4,Me=g*q(de),we=g*.87*Q(de);ne.setXYZ(ue*182+a*14+Z,z.x+V*(Me+y),z.y+V*(.26*Me+X*we*.29),z.z+V*(Y+we))}}}),ae.forEach(({side:F,x:X,curl:_,depth:N,a:d},le)=>{const $=H[d],fe=H[d+1],ue=($.root+fe.root)*.5+4.5,n=Math.min($.growth,fe.growth)*P(W,.26,.63),p=F>0?1-P(Math.abs(X-44),3,10):0,i=n*(12+8*N+4*_)*(1-.94*p),o=($.len+fe.len)*.5,r=Math.min(i,Math.max(0,o-3.1+3.4*_)),s=n*P(r,0,6);for(let S=0;S<=12;S++){const h=S/12;re(X,F,ue+h*r);const a=s*(1.76+.55*_)*Math.pow(1-h,.69)*P(h,0,.17),w=F*(1.3+2.6*_)*h*h*s,g=s*(-9+2.6*Q(J*h)-N*h);for(let y=0;y<14;y++){const Y=2*J*y/14+h*.36*F,Z=a*q(Y),de=a*.64*Q(Y);L.setXYZ(le*182+S*14+y,z.x+V*(Z+w),z.y+V*(.26*Z+F*de*.29),z.z+V*(g+de))}}}),L.needsUpdate=!0,oe.computeVertexNormals();for(let F=0;F<2;F++)for(let X=0;X<v;X++){const _=Math.min(14,Math.floor(X/ee)),N=X/ee-_,d=F*16+_,le=d+1,$=te[d].side,fe=e(te[d].x,te[le].x,N),ue=e(H[d].root,H[le].root,N),n=e(H[d].growth,H[le].growth,N)*P(X,0,6)*P(v-1-X,0,6),p=e(H[d].len,H[le].len,N),i=Q(J*N)**2,o=Math.min(5,.19*p)+i*(5.6+1.62*Q(d*7)+.63*q(d*3));for(let r=0;r<=E;r++){const s=r/E;re(fe,$,ue+n*e(-2.7,o,s));const S=Q(J*s),h=n*(-1.8+S*(10.3+3.1*i)+2.6*s+Q(fe*.8)*S*.54);O.setXYZ((F*(E+1)+r)*v+X,z.x,z.y,z.z+V*h-V*(1-n))}}O.needsUpdate=!0,j.computeVertexNormals(),ne.needsUpdate=!0,A.computeVertexNormals()}}function ct(T,f,V){const R=new Le(1,1,96,64),ce=R.attributes.position,he=new Ve({side:_e,uniforms:T.material.uniforms,vertexShader:`
      varying vec3 eye,normalV;
      varying vec2 skin;
      void main(){
        skin=vec2(uv.x*6.2831853,1.-uv.y);
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;
        normalV=normalMatrix*normal;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 eye,normalV;
      varying vec2 skin;
      uniform float light;
      uniform vec3 bulb;
      void main(){
        float a=skin.x,z=skin.y;
        vec3 n=normalize(normalV),v=normalize(eye);
        if(dot(n,v)<0.)n=-n;
        vec3 lamp=normalize(vec3(-.41+bulb.x,.68,.77));
        float fray=sin(13.*a+7.*z+2.*sin(4.*a+11.*z));
        float strand=sin(31.*a+13.*z+fray*1.7);
        float key=clamp(dot(n,lamp)+.09*fray+.045*strand,0.,1.);
        float wet=pow(max(0.,dot(n,normalize(lamp+v))-.032*abs(strand)),24.);
        float rim=smoothstep(.03,.38,dot(n,v));
        vec3 flesh=mix(vec3(.103,.016,.047),vec3(.50,.108,.096),key*key);
        flesh+=vec3(.12,.026,.015)*(.56+.31*fray+.13*strand);
        float groove=sin(28.*z+2.6*sin(a*3.+4.*z)+.65*fray);
        flesh*= (.67+.33*rim)*(.87+.13*groove);
        flesh+=vec3(.17,.067,.039)*pow(max(0.,strand),6.)*key;
        flesh+=vec3(.79,.49,.39)*wet*(.66+.34*fray);
        float shade=(1.-smoothstep(.06,.84,z))*(.21+.79*smoothstep(.06,.29,z));
        vec3 color=mix(vec3(.029,.004,.021),flesh,shade);
        gl_FragColor=vec4(sRGBTransferEOTF(vec4(color,1.)).rgb*mix(vec3(.16,.27,.46),vec3(.79,.71,.72),light),1.);
      }`}),A=new Ae(R,he);A.frustumCulled=!1,A.name="Pharynx",T.add(A);const{widthSegments:ne,heightSegments:I}=T.geometry.parameters,ve=T.geometry.attributes.position,Q=new me,q=new me,J=new me,P=new me,e=(v,j,O)=>v.fromBufferAttribute(ve,O*(ne+1)+j),te=T.geometry.attributes.drawing,pe=new me,oe=new me,L=Array.from({length:97},()=>new me),{sin:b,cos:ae,PI:ee}=Math,E=V?-1:1;return(v,j,O)=>{if(A.visible=v>.26,!A.visible)return;e(Q,50,I/2),e(q,81,I/2).sub(e(P,19,I/2)).multiplyScalar(.51),e(J,50,0).sub(e(P,50,I)).multiplyScalar(.48);for(let u=0;u<=96;u++){const t=u/96*2*ee,D=80+63*ae(t),se=I*.5*(1-.955*b(t)),z=Math.floor(se);let G=0;for(;G<ne-1&&te.getX(G+1)<D;)G++;const U=(D-te.getX(G))/(te.getX(G+1)-te.getX(G));e(L[u],G,z).lerp(e(P,G+1,z),U),e(pe,G,z+1).lerp(e(oe,G+1,z+1),U),L[u].lerp(pe,se-z),L[u].z-=f*1.5}const m=f*132*Math.min(1,v*1.6);for(let u=0;u<=64;u++){const t=u/64,D=b(j*5.2-9*t),se=1-ge.smoothstep(t,.89,1),z=E*.51*t+.07*b(t*9);for(let G=0;G<=96;G++){const U=2*ee*(G%96)/96+z,C=.5+.5*ae(25*t+1.6*b(U*3+t*4)+.48*b(7*U-t*3)+.33*D),re=.064*ae(3*U+5*t)+.045*b(7*U-4*t)+.026*b(13*U+5*t),W=Math.pow(Math.abs(ae(U-.31)),10)*Math.exp(-((t-.27)**2)*41),k=se*((1-.83*t)*(1+re+.032*D)-.125*C*C-.11*W*O);P.copy(Q).addScaledVector(q,k*ae(U)+E*.12*t+.11*t).addScaledVector(J,k*b(U)+.11*b(t*4)+.038*D*t),P.z-=f*7+m*t,P.lerp(L[G],1-ge.smoothstep(t,0,.24)),ce.setXYZ(u*97+G,P.x,P.y,P.z)}}ce.needsUpdate=!0,R.computeVertexNormals();const c=R.attributes.normal;for(let u=0;u<=64;u++){const t=u*97;c.setXYZ(t+96,c.getX(t),c.getY(t),c.getZ(t))}}}function ft(T,f){return`
    float offsetX=art.x*1080.-${T}.;
    if(abs(skinDepth)<36. && offsetX>-22. && offsetX<${f+22}.){
      float along=clamp(offsetX/${f}.,0.,1.);
      float end=max(0.,max(-offsetX,offsetX-${f}.));
      float d=length(vec2(end,skinDepth));
      float side=skinDepth/max(1.,d), x=offsetX+2.6*side;
      float pulled=smoothstep(.01,.22,front-along);
      float slit=pulled*smoothstep(.007,.085,opening);
      float stretch=slit*smoothstep(.05,.78,opening);
      // A narrow puffed rim precedes the opening. The reflected light
      // follows the raised side of the crease as it travels along the face.
      float peel=pulled*smoothstep(.002,.043,opening)*(1.-smoothstep(.085,.29,opening));
      float striation=sin(.29*x+.62*sin(.37*x)+side);
      float curl=sin(.084*x+side+striation*.19);
      float foldWeight=.5+.5*sin(.131*x+side+.67*curl);
      float flesh=(5.4+1.61*curl+.55*striation+2.6*foldWeight*foldWeight)*(.48+.52*stretch);
      float lip=d/flesh;
      float roll=smoothstep(.03,.81,lip)*(1.-smoothstep(.81,1.74,lip));
      float stain=exp(-d*.11);
      vec3 skin=color.rgb;
      color.rgb*=1.-stain*slit*vec3(.22,.42,.37);
      color.rgb=mix(color.rgb,vec3(.22,.057,.086)+.36*skin,slit*(1.-smoothstep(.0,.71,lip)));
      color.rgb+=vec3(.157,.104,.065)*stretch*roll*(.77+.28*curl+.19*striation);
      // Pigment gathers in the valleys of the stretched skin.
      float fan=x+.36*d*side+2.*sin(.093*x+.16*d);
      float valley=sin(.48*fan+.9*sin(.21*fan));
      float tension=stretch*foldWeight*exp(-.115*abs(d-flesh))*(1.-smoothstep(14.,27.,d));
      color.rgb*=1.-vec3(.23,.41,.32)*tension*smoothstep(.57,1.,valley);
      color.rgb+=vec3(.16,.095,.044)*tension*smoothstep(.2,1.,-valley);
      float wet=exp(-9.*abs(lip-.63))*smoothstep(.03,.9,cos(.23*x+.81*curl));
      color.rgb+=vec3(.34,.23,.14)*wet*stretch;
      // Short oblique tension lines pull away from the hinge. Break the
      // light along the edge without outlining the entire opening.
      float ridgeAt=2.1+.61*curl+.6*striation+.12*sin(x*.93);
      float bruise=exp(-.18*d);
      color.rgb*=1.-peel*bruise*vec3(.32,.68,.55);
      color.rgb+=peel*exp(-abs(d-ridgeAt)*.97)*(.57+.23*side+.21*curl)
        *vec3(.31,.17,.086);
      color.rgb*=1.-peel*exp(-abs(d-ridgeAt-2.5))*(.19+.13*striation);
      float nearFold=skinDepth+4.4+.34*x-.0018*x*x+.48*striation;
      float shortFold=skinDepth+7.7+.61*x-.0064*x*x+.27*striation;
      float farFold=skinDepth-6.2-.00135*(x-82.)*(x-82.)+.55*curl;
      float cheek=smoothstep(-2.,8.,x)*(1.-smoothstep(18.,49.,x));
      float corner=smoothstep(85.,106.,x)*(1.-smoothstep(117.,139.,x));
      float line=cheek*exp(-.86*abs(nearFold))
        +.55*cheek*(1.-smoothstep(6.,26.,x))*exp(-1.1*abs(shortFold))
        +.74*corner*exp(-1.15*abs(farFold));
      float ridge=cheek*exp(-.79*abs(nearFold-1.75))
        +.71*corner*exp(-.94*abs(farFold+1.64));
      color.rgb*=1.-line*stretch*vec3(.42,.54,.42);
      color.rgb+=ridge*stretch*vec3(.17,.10,.063);
      vec2 knot=vec2((along-ripple.x)*10.,(skinDepth-10.)/6.);
      float muscle=ripple.y*exp(-knot.x*knot.x-.1*end);
      color.rgb*=1.-muscle*.54*exp(-pow(abs(knot.y-.8),2.));
      color.rgb+=muscle*vec3(.30,.16,.09)*exp(-knot.y*knot.y);
    }`}const ht=`
uniform float gape,time,light,doorJaw;
float passageWidth=0.;
float crownLimit=0.;
uniform vec3 bulb;
varying vec3 ink;
#ifdef UPPER_TEETH
uniform sampler2D passage;
uniform float entry,through;
#endif
float enamelMask=0.,surfaceMask=0.;
float hashTooth(float n){return fract(sin(n*43.23)*731.35);}
float band(float x,float w){return 1.-smoothstep(w-.48,w+.56,abs(x));}

// A curved crown emerges from each scalloped socket. Offset the darker,
// shorter second row so it only catches the light between the near fangs.
vec3 rowOfTeeth(vec3 col,float x,float y,float side,float span,float seed,float back){
  float pitch=mix(10.3,7.8,back);
  float reveal=smoothstep(.06,.52,gape);
  float thrust=clamp((y-3.-3.*reveal)/(9.+11.*reveal),0.,1.);
  float bend=side*(1.2*thrust-5.8*thrust*thrust)*(.42+.58*reveal);
  float q=(x+bend+.86*sin(.22*x+seed)+1.59*sin(.092*x+seed))/pitch+seed;
  if(doorJaw>0.)q+=.155*sin(.167*x+seed)+.09*sin(.317*x+.7*seed);
  float id=floor(q);
  float r=hashTooth(id);
  float k=hashTooth(id+17.);
  float z=fract(q)-.5;
  float unfold=smoothstep(.035+.08*k,.58-.15*r,gape);
  float len=(10.+13.*r+6.*k)*span*(1.-.27*back)*(.13+.87*unfold);
  float root=(4.7+1.3*k+1.5*sin(.091*x+side)-1.4*back)*(.44+.56*reveal);
  float shape=hashTooth(id+seed*3.1+11.);
  float broken=doorJaw*step(.79,shape);
  len*=mix(1.,(.66+.62*k+.21*r)*(1.-.39*broken),doorJaw);
  // Leave the central throat channel open while the tendons are out.
  // Rear crowns start ten drawing units further in than the front row.
  len=mix(len,min(len,max(1.,crownLimit-root-10.*back)),passageWidth);
  float h=(y-root)/max(len,.8);
  float a=clamp(h,0.,1.);
  float local=z+(.08+.21*k)*a*(1.-a)*side+.28*(r-.5)*a*a;
  float width=(.237+.114*k+.042*sin(id*.89))*(.89+.21*sin(a*5.))*
              pow(max(.0001,1.-a),.57)*(.68+.32*unfold)*(.74+.26*smoothstep(.09,.55,r));
  if(doorJaw>0.){
    local+=.19*(shape-.5)*a+.125*side*sin(3.14*a)*(k-.4);
    width*=mix(.74,1.19,shape)+.09*sin(a*7.+id);
    width=mix(width,.17+.035*cos(id),broken*smoothstep(.55,.89,a));
  }
  float d=max((abs(local)-width)*pitch,max(-2.-h*len,(h-1.)*len));
  // Both banks are solid at the door. Only paint the outer sockets.
  if(doorJaw>0. && back==0.)d=100.;
  float ridge=local/max(.03,width);
  float shade=sqrt(max(0.,1.-ridge*ridge));
  float cap=cos(6.283*z)*.5+.5;
  float socket=root-.56+(.55+1.33*k)*cap+.38*sin(x*.47+seed);
  vec3 ivory=mix(vec3(.45,.18,.13),vec3(.97,.82,.59),smoothstep(.0,.69,a));
  ivory*=.63+.32*shade+.09*r;
  ivory+=vec3(.27,.26,.23)*band((ridge+.35-.18*a)*4.,.25)*smoothstep(.17,.61,a);
  ivory+=vec3(.13,.12,.12)*band(ridge*3.-1.9,.26)*smoothstep(.2,.52,a);
  ivory*=.53+.47*smoothstep(socket-.65,socket+4.4,y);
  col=mix(col,vec3(.104,.021,.051),1.-smoothstep(.14,1.33,d));
  // Make the near crowns pick up light from the gums, with a cast
  // shadow behind the leading edge and darker teeth in the corners.
  if(doorJaw>0.){
    col*=1.-.49*exp(-.21*abs(d))*smoothstep(-2.,2.,y);
    ivory*=.68+.24*smoothstep(0.,42.,min(x,170.-x))+.05*sin(1.7*x+id);
    ivory=mix(ivory,vec3(.54,.168,.104),.34*(1.-a));
    float vein=sin(14.*ridge+2.*a+seed);
    ivory+=vec3(.052,.031,.023)*vein*(1.-a);
    ivory+=vec3(.19,.16,.13)*pow(max(0.,1.-abs(ridge+.29)),5.)*smoothstep(.36,.6,a);
  }
  col=mix(col,ivory,1.-smoothstep(-.66,.35,d));
  float gum=1.-smoothstep(socket-.48,socket+.63,y);
  surfaceMask=max(surfaceMask,max(gum,1.-smoothstep(.15,1.15,d))*(back>0.?smoothstep(12.,29.,ink.z):1.));
  #ifdef TENDON_DEPTH
  // Include the rear crowns, but not the hidden gum behind them.
  float coverage=1.-smoothstep(.14,1.33,d);
  if(back==0.)enamelMask=max(enamelMask,max(gum,coverage));
  else enamelMask=max(enamelMask,coverage*smoothstep(12.,29.,ink.z));
  #else
  if(side>0. && back==0.)enamelMask=max(gum,1.-smoothstep(.14,1.33,d));
  #endif
  float fold=y-socket;
  vec3 tissue=mix(vec3(.23,.029,.064),vec3(.53,.109,.106),exp(-.43*abs(fold+1.8)));
  tissue*=.81+.19*cap;
  tissue+=vec3(.28,.18,.13)*band(fold+1.5,.27)*cap*smoothstep(.32,.85,k);
  return mix(col,tissue,gum);
}

// The large hooks unfold on the real strike and recede at the handoff.
vec3 barb(vec3 col,float x,float y,float reach,float side){
  float v=clamp(y/reach,0.,1.);
  float width=(6.3+1.4*cos(v*5.))*pow(1.-v,.74);
  float d=x-side*(19.*v*v*v-5.*v);
  float edge=max(abs(d)-width,max(2.-y,y-reach));
  surfaceMask=max(surfaceMask,1.-smoothstep(.3,1.9,edge));
  #ifdef TENDON_DEPTH
  enamelMask=max(enamelMask,1.-smoothstep(.3,1.9,edge));
  #endif
  float ridge=d/max(.5,width);
  vec3 ivory=mix(vec3(.29,.089,.059),vec3(.99,.84,.59),smoothstep(.0,.68,v));
  ivory*=1.-.56*ridge*ridge;
  ivory+=vec3(.3,.27,.25)*band(d+width*.48,.6)*smoothstep(.1,.45,v);
  col=mix(col,vec3(.075,.012,.029),1.-smoothstep(.3,1.9,edge));
  return mix(col,ivory,1.-smoothstep(-.7,.45,edge));
}

vec3 maw(float x,float y,float halfGap){
  float span=smoothstep(1.7,16.,halfGap);
  float a=halfGap+y,b=halfGap-y;
  float reveal=smoothstep(.07,.52,gape);
  float throat=abs(y)/max(1.,halfGap);
  float rim=min(a,b);
  float fibre=sin(x*.36+sin(.11*x)*1.8+throat*6.+.47*sin(time*5.));
  float folds=.5+.5*sin(.21*x+.11*y+2.*sin(.057*x)+fibre*.6);
  vec3 col=vec3(.114,.019,.055)+vec3(.42,.091,.092)*folds*exp(-rim*.051);
  col+=vec3(.32,.092,.073)*pow(.5+.5*fibre,4.)*throat;
  col+=vec3(.13,.027,.039)*smoothstep(.0,.68,y/halfGap)*folds;
  if(doorJaw>0.)col*=.57+.43*throat;
  #ifdef UPPER_TEETH
  if(entry>0.)col=mix(col,texture2D(passage,gl_FragCoord.xy/vec2(1440.,810.)).rgb,entry*smoothstep(.04,.40,1.-throat));
  #endif
  float beat=mod(time,8.);
  passageWidth=doorJaw*smoothstep(2.89,3.10,beat)*(1.-smoothstep(4.67,4.92,beat))
    *(1.-smoothstep(33.,53.,abs(x-80.)));
  crownLimit=.55*halfGap;
  vec3 dark=col;
  if(doorJaw==0.){
    col=rowOfTeeth(col,x,a-10.,1.,span,41.,1.);
    col=rowOfTeeth(col,x,b-10.,-1.,span,12.,1.)*vec3(.71,.55,.56);
    col=mix(dark,col,smoothstep(12.,29.,halfGap));
  }
  if(doorJaw>0.)col*=mix(vec3(1.),vec3(.66,.54,.56),smoothstep(.13,.5,throat));
  float strike=mod(time,8.);
  float lock=smoothstep(4.29,4.52,strike)*(1.-smoothstep(4.8,5.12,strike));
  if(doorJaw==0. && lock>0.){
    float reach=lock*min(67.,mix(halfGap*1.52,crownLimit,passageWidth));
    #ifdef UPPER_TEETH
    reach*=1.-.52*entry;
    #endif
    vec3 teeth=barb(col,x-54.,a,1.+reach,1.);
    teeth=barb(teeth,x-141.,a,1.+reach*.89,-1.);
    teeth=barb(teeth,x-89.,b,1.+reach*.86,-1.);
    teeth=barb(teeth,x-119.,b,1.+reach*.73,1.);
    col=mix(col,teeth,lock);
  }
  col=rowOfTeeth(col,x,a,1.,span,23.,0.);
  col=rowOfTeeth(col,x,b,-1.,span*.87,8.5,0.);
  col=mix(vec3(.18,.031,.061),col,smoothstep(.03,.23,gape)*smoothstep(2.,11.,halfGap));
  // The cut rolls inwards over the sockets. Keep the cool crease, a
  // second reflected edge, and short broken highlights on the wet lip.
  float side=sign(y);
  float run=x+.79*sin(.34*x)+side;
  float width=2.36+.84*sin(.11*run+side)+.44*cos(.28*run+side);
  float d=rim/width;
  float curve=smoothstep(.04,.74,d)*(1.-smoothstep(.83,1.68,d));
  float shine=smoothstep(-.15,.84,sin(.35*run+.89*cos(.14*x)));
  float sheen=shine*band((d-.7)*width,.27)*(.84+.16*side);
  vec3 edge=vec3(.29,.067,.088)+vec3(.26,.114,.072)*curve;
  edge+=vec3(.36,.21,.14)*sheen;
  col=mix(col,edge,(1.-smoothstep(.8,1.79,d))*reveal);
  // At a few millimetres of opening the two walls are still pressed
  // together. Their warm scalloped rims and the last scraps of tissue
  // are lit before the enamel is exposed. Avoid a solid black cut.
  if(gape<.31){
    float peel=1.-smoothstep(.085,.31,gape);
    float v=y/max(.25,halfGap);
    float x0=x/170.;
    float tie=34.*x0+1.6*sin(12.*x0);
    float vein=sin(.54*x+1.1*cos(x*.29)+v*.84);
    float bulge=clamp(.65+.22*vein+.39*sin(x*.14+.7*side),.25,1.3);
    float wall=rim/(bulge*min(halfGap*.76,2.1)+.14);
    float reflected=exp(-2.2*abs(wall-.52));
    vec3 fold=vec3(.32,.053,.075)+vec3(.33,.145,.096)*reflected;
    fold+=vec3(.36,.26,.18)*exp(-6.*abs(wall-.44))*shine*(.68+.21*side+.21*vein);
    vec3 slit=mix(vec3(.146,.016,.047)+vec3(.07,.018,.02)*folds,fold,1.-smoothstep(.62,1.75,wall));
    // Only the tips show behind a nearly closed lip. These use the
    // sockets of the exposed teeth so they emerge at the same sites.
    float lit=smoothstep(.058,.17,gape)*smoothstep(2.2,6.,halfGap);
    if(lit>0.){
      float arch=(.3+.7*folds)*smoothstep(.75,2.1,rim);
      float exposed=enamelMask;
      vec3 buried=rowOfTeeth(slit,x,a+.57,1.,.88,23.,0.);
      buried=rowOfTeeth(buried,x,b+.45,-1.,.77,8.5,0.);
      enamelMask=exposed;
      slit=mix(slit,buried,lit*arch*.76);
    }
    float strain=abs(sin(tie*.5+v*.17+.16*sin(.49*x+v)));
    float bridge=1.-smoothstep(.03,.17+.13*v*v,strain);
    slit+=vec3(.53,.19,.132)*bridge*(1.-smoothstep(.08,.2,gape))*(.86+.25*vein);
    col=mix(col,slit,peel);
    span=mix(span,.87,peel);
  }
  // The last fleshy bridges narrow at the centre, then draw back into
  // the sockets. Each is attached to both moving banks in ink coordinates.
  if(gape<.61){
    float h=y/max(halfGap,.2);
    for(int j=0;j<4;j++){
      float i=float(j);
      float root=29.+36.*i+8.*sin(i*7.);
      float snap=smoothstep(.19,.39,gape-.17*hashTooth(i+5.));
      float pull=abs(h);
      float r=(.97+3.1*pow(pull,3.))*(1.-.65*snap);
      float offset=x-root-h*(1.+2.8*cos(4.*i))-.84*sin(4.*h+i);
      float fibreMask=(1.-smoothstep(.0,.83,abs(offset)-r))*smoothstep(-.13,.05,pull-1.17*snap);
      vec3 cord=vec3(.43,.076,.083)+vec3(.48,.28,.18)*exp(-2.2*abs(offset+.44*r));
      col=mix(col,cord,fibreMask*smoothstep(.076,.18,gape));
    }
  }
  // Long threads part first. Widen their ends where they meet the gum.
  float v=y/max(halfGap,1.);
  for(int j=0;j<6;j++){
    float index=float(j), anchor=18.+index*28.+8.*sin(index*23.);
    float taut=1.-v*v;
    float strand=x-anchor-3.*v*sin(index*11.)-taut*(2.*sin(index+time*3.)+3.*v);
    float intact=1.-smoothstep(.59,.66,gape-.48*hashTooth(index+4.));
    float spec=.32+.68*pow(.5+.5*sin(y*.26+index+time*2.),3.);
    surfaceMask=max(surfaceMask,intact*reveal*band(strand,.45));
    col+=vec3(.75,.56,.47)*spec*band(strand,.39+.96*pow(abs(v),6.))*intact*reveal;
  }
  float key=clamp(1.-abs(x/170.-.44-.44*bulb.x),0.,1.);
  return col*(.66+.34*span)*(.88+.21*key)*smoothstep(-.85,1.56,halfGap);
}

void main(){
  vec3 col=maw(ink.x,ink.y,max(.1,ink.z));
  #ifdef TENDON_DEPTH
  if(enamelMask<.46)discard;
  gl_FragColor=vec4(0.);
  #elif defined(UPPER_TEETH)
  vec3 outer=col*mix(vec3(.39,.49,.68),vec3(.9,.85,.85),light);
  if(through>0.)outer=mix(outer,texture2D(passage,gl_FragCoord.xy/vec2(1440.,810.)).rgb,through);
  gl_FragColor=vec4(outer,max(entry,enamelMask));
  #else
  if(doorJaw>0. && gape>.26 && surfaceMask<.36 &&
     length(vec2((ink.x-80.)/65.,ink.y/max(.1,ink.z)))<(.885+.026*sin(ink.y*.36))*smoothstep(.26,.46,gape))discard;
  gl_FragColor=vec4(sRGBTransferEOTF(vec4(col,1.)).rgb*mix(vec3(.16,.27,.46),vec3(.79,.71,.72),light),1.);
  #endif
}`,{sin:K,cos:Ee,PI:be}=Math,{smoothstep:l,clamp:De,lerp:ke}=ge;function qe(T,f,V=!1){const{width:ie,height:B}=T.geometry.parameters,R=new Le(ie,B,60,24);T.geometry.dispose(),T.geometry=R;const ce=f?1620:1440,he=ie/1080,[A,ne,I,ve]=f?[474,294,618,276]:[482,298,621,274],Q=I-A,q=100,J=32,P=153,e=144;function te(n){const p=f?506.43:517.44,i=f?567.99:577.92;if(n>33&&n<69)return ke(p,i,(n-33)/36);const o=n<=33,r=o?n/33:(q-n)/31;return ke(o?A:I,o?p:i,r*r*(3-2*r))+(i-p)/36*(o?33:-31)*r*r*(r-1)}function pe(n){const p=De((n-A)/Q,0,1);return ne+(ve-ne)*p-12*K(be*p)+2.2*K(2*be*p)}const oe=Array.from({length:P+q+e+1},(n,p)=>{const i=p-P,o=i<0?A*(1+i/P):i>q?I+(1080-I)*(i-q)/e:te(i);return{x:o,seam:pe(o)}});let L=0,b=0,ae=0,ee=0,E=0,v=0,j=0,O=0,m=0;const c=f?"smoothstep(635.,755.,art.x*1080.)":"1.-smoothstep(216.,372.,art.x*1080.)";T.material.vertexShader=T.material.vertexShader.replace("p.y+=",`p.y+=(1.-(${c}))*`);function u(n,p){if(L){const a=L*(1-l(p,340,505))*l(n[0],250,380)*(1-l(n[0],650,756)),w=n[0]-515,g=n[1]-342;n=[515+w*Ee(a)-g*K(a),342+g*Ee(a)+w*K(a),n[2]]}if(!v)return n;const i=De((p-318)/(f?650:510),0,1)*l(p,318,338),o=De((p-365)/(f?603:463),0,1)*l(p,365,417),r=V?De((p-345)/1810,0,1)*l(p,345,380):ke(i,o,l(n[0],424,582)*(1-l(n[0],708,799))),s=V?1:f?1-l(n[0],660+64*(1-l(p,358,489)),773):l(n[0],216,381),S=v*s*(1-r)/(1+.62*r),h=j*(1-l(p,300,510))*s;return[n[0]-14*S+h*(f?55:-55),n[1]+(f?63:25)*S+h*20,n[2]+.73*S/he]}const t={value:0};function D(n,p,i){const o=De((n-A)/Q,0,1),r=.24*l(i,0,36),s=(Math.sqrt(4*o*(1-o)+r*r)-r)/(Math.sqrt(1+r*r)-r),S=l(t.value-o,0,.22),h=ee*Math.exp(-((o-E)**2)/.012),a=54*s*(.55+.96*o-.45*o*o),w=(f?294:302)-53*o-11*K(be*o),g=K(be*o)*(2.1*K(3*be*o+.35)+.87*Ee(9*be*o)),y=O*(2.3*K(3*be*o+.26)+1.2*K(7*be*o+m*.28)),Y=f?1-o:o,Z=(ze,Fe,je)=>Math.exp(-(((Y-ze)/Fe)**2))*(1-l(b,je-.09,je)),de=s*l(b,.02,.14)*(Z(.31,.123,.41)+.81*Z(.69,.086,.26)),we=.77*(s*(1-l(i,0,25))*l(b,.035,.28))*(2.9*K(14*Y+m*.42)+1.2*K(31*Y+.7)+.62*Ee(53*Y)),Te=(w-p)*b-S*(a*b+2*h*s)+O*(s-1)*4.4-y*s*.35+we*.64,Xe=S*((2*a+g)*(.49*ae+.51*b)+s*(6*h+O*(5.2+1.5*K(5*be*o+m))+y)),Oe=Xe*.22*de*(1-l(i,0,33)),Pe=Xe-2*Oe+we*.76*S,xe=(5+(f?31:33)*o)*b+O*(1-2*o)*4.5,ye=l(b,.006,.043)*(1-l(b,.065,.247))*S*s*(1-l(i,0,13)),Ce=Te+Oe;if(ye>0){const ze=.67*K(18*o+.72*K(29*o))+.34*K(45*o+.4)+.18*Ee(87*o),Fe=Math.max(0,Ee(34*o+1.6*K(12*o)))**4,je=Pe*.32*ye*Fe;return{slide:xe,lift:Ce+je+.98*ye*ze,gap:Pe-2*je}}return{slide:xe,lift:Ce,gap:Pe}}function se(n,p,i,o){const r=p+i,s=Math.abs(i),S=b*l(n,387,492)*(1-l(n,643,766))*l(r,-25,159),h=ae*l(n,426,513)*(1-l(n,605,725))*(1-l(r,357,505)),a=o?h:S,w=(o?13:24+.14*(r-264))*a,g=(o?33:-49-.139*(n-480))*a,y=l(n,A-78,A)*(1-l(n,I,I+124));if(s>100||!y&&!a)return[n+w,r+g,6*a];const{slide:Y,lift:Z,gap:de}=D(n,p,s),Me=1-l(s,24,100),we=o?82:40+42*(1-l(n,A,A+58)),Te=1-l(s,0,we),Xe=5*b+(o?.11*de*l(n,A,A+23)*(1-l(n,I-24,I)):0);return[n+ke(w,Y*y,Me),r+ke(g,(Z+(o?de:0))*y,Te),ke(6*a,Xe*y,Te)]}const z=T.material.clone();z.fragmentShader=z.fragmentShader.replace("float bias=","float bias=smoothstep(.28,.36,art.y)*");const G=T.material;G.uniforms.tears={value:new me},z.fragmentShader=`uniform vec3 tears;
`+z.fragmentShader.replace("float rim=mix(low,shut,blink);",`
      float rim=mix(low,shut,blink)+tears.z*shape*(1.-blink)*(axis.x<220.?1.:.56);`).replace("float width=unit*",`
      float water=1.-smoothstep(.2,1.32,abs(y-rim-.48));
      rgb+=vec3(.59,.53,.49)*water*tears.x*shape*(.46+.43*cos(x*8.))*(1.-blink);
      float width=unit*`).replace("float depth=(line+",`
      if(tears.x>0.){
        vec2 trail=socket-${f?"vec2(164.,174.)":"vec2(186.,220.)"};
        float fall=tears.y*${f?"37.":"18."};
        float along=clamp(trail.y,0.,fall);
        float dx=trail.x+along*${f?".18":".29"}+.68*sin(along*.26);
        float width=1.55+.25*cos(along*.47);
        float track=1.-smoothstep(width-.72,width+.64,length(vec2(dx,trail.y-along)));
        vec2 q=vec2(dx,trail.y-fall)/(vec2(3.15,4.48)*(.68+.32*tears.y));
        q.x*=1.-.24*clamp(q.y,-1.,1.);
        float drop=1.-smoothstep(.75,1.16,length(q));
        float shine=exp(-19.*dot(q+vec2(.26,.26),q+vec2(.26,.26)));
        float glint=exp(-5.*abs(q.y-.63));
        float wet=tears.x*smoothstep(-3.,.1,trail.y)*(1.-smoothstep(-6.,-1.,skinDepth));
        color.rgb*=1.-wet*(.21*track+.32*drop);
        color.rgb+=wet*vec3(.94,.91,.92)*(track*(.13+.34*exp(-3.*abs(dx+.8)))+
          drop*(.085+.92*shine+.5*glint));
      }
      float depth=(line+`),G.uniforms.swallow={value:new Ge},G.fragmentShader=`uniform vec2 swallow;
`+G.fragmentShader.replace("vec2 face=uv*scale-",`
    vec2 throatPoint=uv*scale-${f?"vec2(521.,365.)":"vec2(534.,412.)"};
    throatPoint.y-=swallow.y*${f?"46.":"30."};
    vec2 radius=throatPoint/vec2(49.,32.);
    float contraction=swallow.x*exp(-dot(radius,radius));
    uv.y+=contraction*10./scale.y;
    uv.x-=contraction*throatPoint.x*.17/scale.x;
    vec2 face=uv*scale-`);function U(n){const p=new Le(ie,B,oe.length-1,76),{position:i,uv:o}=p.attributes,r=new Se(new Float32Array(i.count),1);p.setAttribute("cutDistance",r);for(let h=0;h<i.count;h++){const{x:a,seam:w}=oe[h%oe.length],g=1-o.getY(h),y=n?(ce-w)*g**1.8:-w*(1-g)**1.37;o.setXY(h,a/1080,1-(w+y)/ce),r.setX(h,y)}function s(){for(let h=0;h<i.count;h++){const a=oe[h%oe.length],w=r.getX(h),[g,y,Y]=u(se(a.x,a.seam,w,n),a.seam+w);i.setXYZ(h,(g-540)*he,B/2-y*B/ce,Y*he)}i.needsUpdate=!0}const S=P+(n?0:i.count-oe.length);return{geo:p,update:s,start:S,position:i}}const H=U(!0),C=U(!1),re={value:new Ge},W={value:0},k={value:1},M={value:0};z.uniforms={...G.uniforms,opening:W,ripple:re,front:t},z.vertexShader=`attribute float cutDistance; varying float skinDepth;
`+z.vertexShader.replace("art=vec2(uv.x,1.-uv.y);","skinDepth=cutDistance; art=vec2(uv.x,1.-uv.y);"),z.fragmentShader=`varying float skinDepth; uniform vec2 ripple; uniform float opening,front;
`+z.fragmentShader.replace("uv.xy-=head*vec2(gesture.z*2.,gesture.z*4.+blink*1.1)","uv.xy-=head*mix(1.,smoothstep(3.,68.,abs(skinDepth)),opening)*vec2(gesture.z*2.,gesture.z*4.+blink*1.1)").replace("vec2 gaze=mix",ft(A,Q)+`
vec2 gaze=mix`);const x=new Le(1,1,q,J),F=x.attributes.position,X=new Se(new Float32Array(F.count*3),3);x.setAttribute("drawing",X);const _=new Ve({side:_e,uniforms:{doorJaw:{value:V?1:0},gape:W,time:M,light:k,bulb:G.uniforms.bulb,passage:{value:null},entry:{value:0},through:{value:0}},vertexShader:`
      attribute vec3 drawing;
      varying vec3 ink;
      void main(){
        ink=drawing;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:ht}),N=new Ae(C.geo,z),d=new Ae(x,_);d.frustumCulled=!1,T.add(N,d);const le=V?ct(d,he,f):void 0,$=new Ae(x,new Ve({uniforms:_.uniforms,vertexShader:_.vertexShader,side:_e,transparent:!0,depthTest:!1,depthWrite:!1,defines:{UPPER_TEETH:1},fragmentShader:_.fragmentShader}));$.matrixAutoUpdate=!1,$.frustumCulled=!1;const fe=V?it(d,$,he,f):void 0;function ue(){const n=.005*K(z.uniforms.time.value*1.83),p=C.position,i=H.position;for(let o=0;o<=q;o++){const{x:r,seam:s}=oe[P+o],S=(r-A)/Q,h=C.start+o,a=H.start+o,w=(p.getY(h)-i.getY(a))*.5*ce/B,g=n*l(1-s/ce,.55,.9);for(let y=0;y<=J;y++){const Y=y*(q+1)+o,Z=y/J,de=K(be*Z)*b*l(w,0,9);F.setXYZ(Y,ke(p.getX(h),i.getX(a),Z),ke(p.getY(h),i.getY(a),Z)+g,ke(p.getZ(h),i.getZ(a),Z)-31*he*de*K(be*o/q)),X.setXYZ(Y,170*S,(2*Z-1)*w,w)}}F.needsUpdate=X.needsUpdate=!0}return(n,p,i,o,r=!1,s,S=0,h=0)=>{L=S,M.value=i,W.value=b=n,ae=b*(1+p+.04*K(11*i));const a=i%8;O=l(b,.042,.28)*(1-l(b,.31,.81)),m=K(a*5.7)+.63*K(a*9.3);const w=l(a,4.39,4.62);v=1.135*w*(1-l(a,4.78,5.48))+.22*l(a,3.83,4.01)*(1-l(a,4.04,4.24))-.12*l(a,4.06,4.3)*(1-w),j=(r?0:l(a,4.69,4.84)*(1-l(a,4.89,5.25)))-.18*l(a,4.12,4.34)*(1-w),t.value=1.22*l(a,.65,1.98)*(1-l(a,6.12,6.84)),ee=l(a,.65,1.14)*(1-l(a,1.82,2.24))+.64*l(a,5.9,6.14)*(1-l(a,6.36,6.82)),E=a<4?.12+.67*l(a,.73,1.99):.79-.67*l(a,6.01,6.74),re.value.set(E,ee);const g=b>1e-4;return T.geometry=g?H.geo:R,T.material=g?z:G,N.visible=g,d.visible=b>.003,g&&(k.value=o,H.update(),C.update(),d.visible&&(ue(),fe?.(b,i),le?.(b,i+h,l(h,0,.32)),s&&(d.updateWorldMatrix(!0,!1),$.matrix.copy(d.matrixWorld),$.matrixWorldNeedsUpdate=!0,s.forEach((y,Y)=>{const Z=Y<2?Math.round(q*(Y?.69:.33))+Math.round(J*.5)*(q+1):Y-2;y.fromBufferAttribute(F,Z).applyMatrix4(d.matrixWorld)})))),$}}function dt(){const T=document.createElement("canvas");T.width=810,T.height=540;const f=T.getContext("2d");f.globalCompositeOperation="lighter",f.fillStyle="red",f.fill(new Path2D(`M422 367 Q411 322 441 292 L465 290 511 256 536 250 Q550 238 562 246
    L570 247 570 239 C572 227 665 226 679 240 L679 261
    Q712 241 715 277 Q737 294 727 313 Q735 343 703 367 L672 376
    Q612 387 575 372 Q561 388 499 381 L465 369 Z`)),f.fillStyle="lime",f.fill(new Path2D(`M126 273 Q187 194 257 228 L293 239 328 255 360 254 400 270 428 274
    Q451 276 465 295 L448 368 Q434 388 399 386 L366 392 306 391
    Q228 406 157 374 Q123 348 126 273`));const V=new Je(T);return V.flipY=!1,V}function pt(T,f,V,ie){const B=T.material,R=f.material;function ce(L,b,ae){const ee=L.children[1],E=new Ae(new Le(b,ae),ee.material.clone());return E.rotation.x=-Math.PI/2,L.add(E),(v,j,O)=>{const{width:m,height:c}=L.geometry.parameters,u=E.position.set(m*(v/360-.5),c/2-m*j/360,0).add(L.position);u.lerp(ie.position,(.782-u.y)/(ie.position.y-u.y)).sub(L.position),E.material.opacity=O,E.visible=O>0}}const he=ce(T,.42,.24),A=ce(T,.41,.26),ne=ce(f,.31,.16),I=T.children[1].material,ve=I.opacity,Q=V.position.clone(),q=new Ze,J=new Ze,P={value:0},e={value:0},te={value:0},pe={value:new Ge};B.uniforms.farWrist=pe;for(const L of[B,R])L.uniforms.wideShot=te,L.fragmentShader=`uniform float wideShot;
`+L.fragmentShader.replace("float bias=1.;","float bias=1.+wideShot*3.;");Object.assign(B.uniforms,{grip:{value:q},armPose:{value:J},liftCup:P,parts:{value:dt()}}),B.fragmentShader=`
    uniform mat3 grip,armPose;
    uniform vec2 farWrist;
    uniform sampler2D parts;
    uniform float liftCup;
    vec2 pieceAt(vec2 p){
      vec2 st=p/vec2(810.,540.);
      return texture2D(parts,clamp(st,0.,1.)).rg;
    }
  `+B.fragmentShader.replace("vec2 uv=art;",`
    vec2 uv=art;
    float layer=0.,sleeveLight=1.;
    if(liftCup>0.){
      vec2 size=vec2(1080.,1440.), origin=vec2(120.,300.);
      vec2 p=art*size-origin;
      vec2 h=(grip*vec3(p,1.)).xy, a=(armPose*vec3(p,1.)).xy;
      // The elbow rolls on the table. The cuff stays a constant length while
      // the fabric behind it shortens in projection as the wrist approaches.
      vec2 elbow=vec2(658.-24.*liftCup,320.);
      vec2 axis=farWrist-elbow, delta=p-elbow;
      float reach=length(axis);
      vec2 dir=axis/reach;
      float along=dot(delta,dir);
      float travel=clamp(along/reach,0.,1.);
      float across=dot(delta,vec2(-dir.y,dir.x))-11.*sin(3.14159*travel)*liftCup;
      float radius=mix(62.,42.,smoothstep(.15,.96,travel));
      radius+=smoothstep(80.,160.,reach)*sin(3.14159*travel)*(4.*sin(along*.101)+2.4*sin(along*.19));
      float endDist=max(-along,along-reach);
      float outline=length(vec2(across,max(0.,endDist)))-radius;
      float cuff=reach-along;
      float fold=10.*sin(3.14159*travel)*sin(.056*across+.025*along);
      float sleeveX=215.+158.*clamp(along/max(1.,reach-34.),0.,1.)+min(0.,along)*.83;
      float roll=1.-smoothstep(29.,46.,cuff);
      vec2 back=vec2(mix(sleeveX,412.-clamp(cuff,0.,48.),roll)+fold,
                     321.+across*(55.-14.*roll)/radius);
      if(pieceAt(h).r>.45){uv=(h+origin)/size;layer=1.;}
      else if(pieceAt(a).g>.45){uv=(vec2(min(a.x,416.),a.y)+origin)/size;layer=1.;}
      else if(outline<0. && cuff> -8.){
        uv=(back+origin)/size;layer=2.;
        sleeveLight=(.31+.69*smoothstep(0.,3.8,-outline))*(.86-.21*across/radius);
        sleeveLight*=1.-.31*exp(-abs(cuff-39.+.1*across)*.28);
      }
      else if(p.y>145. && p.y<400. && p.x>90. && p.x<772.){
        // The elbow stays at the table. Continue the shirt beneath the moving wrist.
        float edge=smoothstep(140.,244.,p.x);
        if(p.x>580. && p.x>689.-.31*(p.y-145.))discard;
        float limit=205.+63.*smoothstep(254.,425.,p.x)-54.*smoothstep(439.,560.,p.x);
        vec2 under=vec2(p.x-.18*smoothstep(480.,600.,p.x)*max(0.,p.y-limit),min(p.y,limit)+.12*max(0.,p.y-limit));
        uv=mix(art,(under+origin)/size,edge*smoothstep(145.,218.,p.y));
        layer=-1.;
      }
    }
  `).replace("float head=1.-smoothstep(.17,.30,art.y);","float head=layer<=0.?1.-smoothstep(.17,.30,art.y):0.;").replace("float bias=",`if(layer>0.)nearMask=1.;
      if(layer<0.)nearMask*=1.-smoothstep(165.,201.,art.y*480.);
      float bias=`).replace("if(portrait)","if(layer==2.)color.rgb*=vec3(.87,.75,.80)*sleeveLight; if(portrait)"),R.uniforms.keySlide=e,R.fragmentShader=`uniform float keySlide;
`+R.fragmentShader.replace("vec2 uv=art;",`
    vec2 uv=art;
    vec2 table=art*vec2(1080.,1620.);
    float wrist=smoothstep(213.,420.,table.x)*(1.-smoothstep(564.,611.,table.x))
      *smoothstep(650.,765.,table.y)*(1.-smoothstep(849.,930.,table.y));
    uv-=wrist*keySlide*vec2(-38.,-6.)/vec2(1080.,1620.);
  `);const oe=ge.smoothstep;return(L,b,ae)=>{te.value=ae;const ee=(W,k,M,x)=>oe(L,W,k)*(1-oe(L,M,x));e.value=b?ee(9.64,10.36,10.72,11.38)+.42*ee(11.64,11.96,12.12,12.58):0;const E=P.value=b?0:ee(9.37,10.72,11.84,13.21);I.opacity=ve*(1-.83*E),he(103,225,.87*E),A((778-24*E)/3,226,.89*E),ne(158-12.67*e.value,276-2*e.value,.9*te.value);const v=.3*ee(10.59,11.32,11.51,11.98)*E,j=.09*E+v,O=570-142*E+36*Math.sin(Math.PI*E),m=239-215*E-7*v,c=Math.cos(j),u=Math.sin(j);q.set(c,u,O-570*c-239*u,-u,c,m+570*u-239*c,0,0,1);const t=new Ge(432,331).applyMatrix3(q);pe.value.set(700,322).applyMatrix3(q);const D=new Ge(189,304),se=t.sub(D),z=se.length()/Math.hypot(243,27),G=se.angle()-Math.atan2(27,243),U=Math.cos(G),H=Math.sin(G);J.set(U*z,-H,0,H*z,U,0,0,0,1);const C=D.clone().sub(D.clone().applyMatrix3(J));J.elements[6]=C.x,J.elements[7]=C.y,J.invert();const re=new Ge(624,239).applyMatrix3(q);return V.position.copy(Q).add(new me(re.x-624,239-re.y,0).multiplyScalar(1.74/1440)),q.invert(),E}}async function kt(T,f,V=!1){const ie=new Ne({canvas:T,preserveDrawingBuffer:!0});ie.setSize(1440,810,!1);const B=new Re(32,16/9,.05,12),R=new Ie,ce={value:1},[he,A,ne]=await Promise.all([V?null:new Qe().loadAsync(f?"./assets/motel/room02.gltf":"./assets/kitchen/room.glb"),Be(R,"kostya"),Be(R,"marta"),He(!1)]);if(V){R.background=new $e(1381403);const v=new Ke;st(v,"kitchen",!0),v.position.set(.03,0,-2.5),R.add(v)}else he&&R.add(he.scene);const I=f?et(R,V):void 0,ve=f?void 0:at(he.scene,"kitchen"),Q=nt(R,f?"room02":"kitchen"),q=rt(R,ce),J=R.getObjectByName("PendantLight"),P=lt(ie,B,ce),e=ge.smoothstep;if(f){for(const v of[A,ne])v.person.material.fragmentShader=v.person.material.fragmentShader.replace("float bias=1.;","float bias=0.;");A.person.material.fragmentShader=A.person.material.fragmentShader.replace("if(color.a<.62) discard;",`if(color.a<.62) discard;
       float shoulder=art.y*1620.;
       float sleeve=art.x*1080.-199.5-2.8*smoothstep(465.,535.,shoulder)
         +13.4*smoothstep(590.,678.,shoulder)+4.8*smoothstep(730.,815.,shoulder);
       if(shoulder>440.){
         if(sleeve<0.) discard;
         color.rgb*=.57+.43*smoothstep(.2,4.2,sleeve);
       }`)}const te=[qe(A.person,!1,f),qe(ne.person,!0,f)],pe=f?()=>0:pt(A.person,ne.person,A.vapor,B),oe=ot(ie,f,V),L=Array.from({length:103},()=>new me);function b(v){const j=[[4.39,4.39],[5.42,4.5],[5.92,4.61],[6.05,4.675],[6.5,4.94],[7.14,5.14]];if(v<=4.39)return v;for(let O=1;O<j.length;O++){const[m,c]=j[O-1],[u,t]=j[O];if(v<u)return c+(t-c)*(v-m)/(u-m)}return v-2}const ae=4.39;function ee(v,j="normal",O=-1,m){const c=v>=Ye?1:0,u=v-c*Ye,t=b(u),D=t+c*8,se=t-tt[c],z=j==="original"?0:t,G=e(t,8.52,10.36);B.position.set(c?.72:-.675,(c?1.198:1.174)-G*(c?.128:.084),-1.98+G*(c?.48:.31));const U=O>=0&&O<ae&&t>=O;if(U){const o=e(t,O,O+.32)*(1-e(t,6.85,8.52));B.position.z+=.51*o,B.position.y+=.15*o}let H;if(I){if(H=I(m??{angle:1.35,step:0,cut:0},B,u),V){const o=m?.step??0;T.style.filter=o>0?"brightness("+(1-.42*o)+")":""}for(const[o,r]of[A,ne].entries()){r.person.visible=c===o;const s=m?.step??0,S=(m?.cut??0)>0,h=e(m?.cut??0,.012,.247),a=m?.flank??0;r.person.position.set(.348-.82*a+s*(V?S?-.36:.16:S?.36:1.72),(o?.695:.652)+.445-.39*h,-1.23-h*.88),r.person.material.uniforms.poseBounds.value.setX(r.person.position.x).setY(r.person.position.y+r.person.geometry.parameters.height/2),r.vapor&&(r.vapor.visible=!1)}}const C=pe(z,c===1,G),re=(o,r,s,S)=>e(se,o,r)*(1-e(se,s,S)),W=re(-.19,.015,.075,.29),k=re(.08,.27,.34,.72),M=j==="off"?0:1;Q(M),q(M),f&&(J.intensity*=.69),J.position.x=j==="swing"?.42*Math.sin(D*3):0;const x=e(t,2.86,3.04),F=e(t,5.14,6.07),X=m?e(u,3.36,3.68):e(t,3.94,4.04),_=m?e(u,ae,ae+.059):e(t,4.26,4.48),N=.045*e(t,.65,.95)+.24*e(t,1.64,2.21)+.715*x-.12*e(t,3.12,3.49)-(m?.095:.73)*X+(m?.215:.85)*_,d=e(t,6.01,6.19)*(1-e(t,6.27,6.85)),le=e(t,4.61,4.675)*(1-(U?e(t,4.7,4.94):e(t,4.94,5.17))),$=U?0:e(t,4.78,4.84)*(1-e(t,4.93,5.03)),ue=(m&&!U?.19*e(m.gripTime??0,.13,.43)*(1-e(m.cut,0,.15))*(1-e(m.loss??0,0,.24)):0)+N*(1-F)+.19*d-(U?.76:.44)*le-.09*$,n=Math.max(0,t-3.04),p=.23*Math.sin(n*21)*Math.exp(-n*4)-.21*e(t,4.31,4.44)*(1-e(t,4.44,4.67));let i;for(const[o,r]of[A,ne].entries()){r.lamp(J),r.update(D,M,j==="speech"?t:-1,0,j==="speech"?"Слышишь?":"");const s=r.person.material.uniforms,S=o===c&&j!=="original",h=o===c?e(t,.52,1.14)*(1-e(se,.48,.89)):0;if(s.stare.value=h*(c?.48:.95),s.swallow.value.set(0,0),s.tears.value.set(0,0,0),S&&t>.52&&(s.blink.value=re(.39,.46,.56,.71),t>6.85)){const g=e(se,.42,1.35);s.time.value=ge.lerp(6.85,D-c*8,g)+c*10,s.gesture.value.z=-3.6*W+2.35*k+1.4*re(.65,1.1,1.32,2.1),s.swallow.value.set(W+.66*k,e(se,.02,.36)),s.eyes.value.y=ge.lerp(s.eyes.value.y,2.8,re(.55,.73,1.45,2.3));const y=e(t,9,9.68)*(1-e(t,12.54,13.43));if(s.gesture.value.z+=c?3.5*y:1.55*C,c&&y>0&&s.eyes.value.set(-1.6*y,8*y),!c&&C>0){const Y=e(t,11.36,11.49)*(1-e(t,11.51,11.78));s.swallow.value.set(.57*Y,e(t,11.45,11.74)),s.blink.value+=.6*e(t,10.72,11.1)*(1-e(t,11.52,11.93))}s.blink.value+=e(t,9.05,9.13)*(1-e(t,9.17,9.29))+e(t,12.48,12.55)*(1-e(t,12.61,12.76))}let a=0;if(S&&m&&t<4.64){const g=e(t,.08,.51)*(1-e(t,4.39,4.64)),y=e(t,3.38,3.53);if(c)a=g*(.185*e(t,.48,1.56)-.245*y),s.eyes.value.set(-4+11*y,-2.8+3*y),s.stare.value=.52*(1-y),s.blink.value=0;else{const Y=e(t,.35,.92)-e(t,2.52,3.23),Z=e(t,2.58,3.31);a=g*(.126*Y-.089*Z),s.eyes.value.set(-4+9*Z,3*Y-3*Z),s.blink.value=e(t,1.24,1.32)*(1-e(t,1.38,1.53)),s.stare.value=.94*Z}}if(S&&m&&t>1.55&&t<6.85){const g=m.gripTime??0,y=m.cut,Y=e(t,1.55,2.2)*(1-e(t,2.38,2.83)),Z=e(t,2.83,3.05)*(1-e(t,3.22,3.56)),de=e(g,0,.24),Me=e(t,1.91,3.14)*(1-e(t,5.55,6.12)),we=e(g,c?.31:.53,c?1.78:2.16),Te=t+g,Xe=Math.sin(Te*49+c)*.76+Math.sin(Te*31)*.39,Oe=e(g,.42,.67)-e(g,1.63,1.92);s.tears.value.set(Me,we,Me*Xe*(.35+Oe)),s.talking.value=0,s.gesture.value.x=s.gesture.value.y=0;const Pe=e(y,0,.09)*(1-e(y,.15,.39)),xe=Math.max(Y,Z,de)*(1-e(t,6.1,6.85));if(xe>0){const ye=e(g,.72,.84)-e(g,1.52,1.64),Ce=e(g,1.62,1.83)-e(g,2.36,2.66),ze=c?Math.max(Pe,Y*.54,e(g,1.45,1.51)-e(g,1.55,1.68)):Math.max(Z,Pe,Ce,e(g,.15,.24)-e(g,.42,.55)),Fe=c?(.91-.38*Ce-.29*ye)*(1-ze):1.23*(1-ze)-ze;s.stare.value*=1-xe,s.expression.value.set(1.13*Fe,c?.4:-.32,(c?1.14:1.55)*Fe,-.86).multiplyScalar(xe),s.blink.value=ge.lerp(s.blink.value,ze,xe),s.eyes.value.x=ge.lerp(s.eyes.value.x,c?4-5*ye:-2+6*ye,xe),s.eyes.value.y=ge.lerp(s.eyes.value.y,c?3-4*ye:-4+3*ye,xe),a+=xe*(c?-.052:.075),s.gesture.value.z*=1-xe}}const w=te[o](o===c&&j!=="original"?ue:0,p,D,M,U,o===c?L:void 0,a,m?.gripTime??0);o===c&&(i=w)}if(ve?.(ie,B,D*1e3),I){B.clearViewOffset();const o=e(m?.loss??0,.24,.87);if(o){B.updateMatrixWorld();const r=L[0].clone().lerp(L[1],.5).project(B);B.setViewOffset(1440,810,720*o*r.x,-405*o*r.y,1440,810)}}P(R),(!m||m.angle>.005||m.cut>0)&&i&&j!=="original"&&u>(m?2.89:3.64)&&u<7.42&&oe(u,L,i,B,U,M,J.position.x,c===1,m,H)}function E(v,j){ee(v*Ye,"normal",-1,{angle:j?1.35:0,step:j?0:1,cut:0})}return{renderer:ie,frame:ee,prime:E}}export{kt as cohabitantScene};
