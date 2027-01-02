import{ac as ae,ah as se,j as oe,p as T,D as R,M as L,P as G,bj as ne,bk as ie,aK as re,n as le,d as W,a8 as ce,ab as ve,V as I,a3 as fe,o as he}from"./AudioSynth-CPa6-3b0.js";const H=.8,E=.52,O=[[.36,-.38,.13,.0027],[.43,-.51,.27,.0015],[.59,.34,-.16,.0036],[.76,-.07,-.24,.0021],[.94,-.53,.39,.0031],[1.06,.27,-.11,.0018],[1.32,.06,.21,.0038],[1.41,.24,.14,.0015]],r=W.smoothstep,K=.71,N=s=>.51*r(s,-.21,.83)+.39*r(s,.56,1.08)+1.08*r(s,.94,2.12),_=O.map(([s])=>{let l=0,d=2.1;for(let i=0;i<16;i++){const m=(l+d)/2;s+.49-N(m)>.19?l=m:d=m}return d});function de(s,l){const d=s.currentTime+K+H,i=s.sampleRate,m=s.createBuffer(2,Math.ceil(i*2.15),i),B=m.getChannelData(0),q=m.getChannelData(1);let b=l?392:735;const f=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;_.forEach((A,j)=>{const y=O[j][3]/.0038,h=(l?-1:1)*(.35+.3*f())*(j%2?-1:1);for(let c=0;c<6;c++){const x=Math.floor(i*(A+(c===0?-.048:c===1?0:.012+.071*f()))),P=(l?1.13:1)*(c===0?264:c===1?920:470)*(1.23-.44*y+.48*f());let S=0,t=0,M=0,e=0;for(let a=0;a<i*.11;a++){const o=a/i;t+=.23*(f()*2-1-t),M+=.14*(t-M),S+=2*Math.PI*P*(.44+1.35*Math.exp(-o*114)+.19*Math.sin(o*143))/i;const D=c===0?Math.sin(Math.PI*Math.min(1,o/.052))*.22:Math.min(1,o*1200)*Math.exp(-o*(c===1?93:84))*(c===1?1:.51);e+=.19*(Math.sin(S+2.7*M)-e);const w=.14*y*D*(1.32*(t-M)+.84*e);B[x+a]+=w*(1-h),q[x+a]+=w*(1+h)}}});const z=s.createBufferSource();z.buffer=m,z.connect(he(s)),z.start(d)}function me(){const s=new ae(76,1.7777777777777777,.008,5),l=new se;l.background=new oe(524551);const d={value:0},i={value:0},m=`
      uniform float age,lateral;
      vec3 wall(float a,float z,out float tone){
        float inner=smoothstep(.22,.74,z);
        float x=cos(a),y=sin(a);
        float depth=z+cameraPosition.z;
        // Reserve room for the near plane through both swallowing pulses.
        float guard=1.-smoothstep(.06,.245,abs(depth));
        float phase=z*10.-age*4.8;
        float squeeze=exp(-6.*pow(abs(z-.42-age*.48),2.));
        float ridge=sin(18.*z+3.4*x*x+.84*y-2.*age+lateral*1.6*sin(a*3.+phase*.53));
        float lobe=cos((7.-2.*lateral)*a+z*(2.+lateral*3.));
        float fold=pow(.5+.5*cos(a-2.6+.6*sin(phase*.56)),5.);
        float r=(1.+.105*ridge+.064*lobe-.19*fold)*(1.-smoothstep(2.5,3.55,z));
        float w=mix(.33,.24+.034*cos(phase),inner);
        float h=mix(.228,.131+.041*cos(phase),inner);
        float swallow=smoothstep(1.33,1.97,age);
        h*=1.-.41*squeeze-.46*swallow;
        vec2 radius=mix(vec2(w,h),vec2(h*1.08,w*.94),lateral);
        radius=max(radius,vec2(.145,.123)*guard);
        vec2 offset=vec2(.047*sin(z*3.7+age),.026*sin(z*4.+x*2.))*inner;
        vec2 xy=vec2(x,y)*radius*r+offset*(1.-guard);
        float roll=lateral*(.48*sin(z*4.-age)+.17);
        xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*xy;
        float sheen=cos(a*3.+z*5.-age);
        tone=2.65+1.49*ridge+.58*lobe+.44*x-.37*y+.36*sheen
          -max(0.,depth-.09)*3.25-.53*fold+.62*inner;
        return vec3(xy,-z);
      }`,B=new T({uniforms:{age:d,lateral:i},side:R,vertexShader:`${m}
      varying float tone; varying vec2 lining; varying vec3 eye;
      void main(){
        float z=uv.y*4.28-.68,a=uv.x*6.283185;
        vec3 point=wall(a,z,tone);
        lining=vec2(a,z);
        eye=(modelViewMatrix*vec4(point,1.)).xyz;
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`uniform float lateral,age;
      varying float tone; varying vec2 lining; varying vec3 eye;
      // Periodic in the angular coordinate so the seam stays invisible.
      float film(vec2 p){
        return .48*sin(p.x*3.+1.6*sin(p.y))+.32*cos(p.y*2.-p.x*2.)
             +.2*sin(5.*p.x+3.*p.y);
      }
      void main(){
        // Broad ink shadows, narrow wet highlights, no radial texture streaks.
        vec3 c=vec3(.034,.016,.06);
        c=mix(c,vec3(.104,.048,.125),smoothstep(.82,.93,tone));
        c=mix(c,vec3(.209,.085,.179),smoothstep(1.82,1.94,tone));
        c=mix(c,vec3(.348,.135,.223),smoothstep(2.86,3.01,tone));
        c=mix(c,vec3(.54,.235,.312),smoothstep(3.91,4.06,tone));
        c=mix(c,vec3(.88,.53,.52),smoothstep(4.97,5.08,tone));
        c*=mix(vec3(1.26,.94,.78),vec3(.85,.96,1.22),lateral);
        // The small folds ride the lining. Only the reflection travels
        // over them as the camera passes the two banks of teeth.
        float a=lining.x,z=lining.y;
        float warp=film(vec2(a*2.,z*8.));
        vec2 uv=vec2(a+.071*warp,z+.027*sin(a*7.+z*8.));
        float furrow=sin(uv.y*52.+uv.x*4.+2.6*warp);
        float fibre=film(uv*vec2(8.,27.));
        float fine=film(uv*vec2(21.,71.));
        float focus=(1.-smoothstep(.26,.85,length(eye)))*smoothstep(.38,2.4,tone);
        float vein=abs(sin(uv.x*9.+uv.y*8.+warp*2.+.22*fibre));
        float seam=(1.-smoothstep(.025,.12,vein))*smoothstep(-.4,.46,warp);
        c*=1.+focus*(.155*furrow+.23*fibre+.065*fine-.32*seam);
        vec3 viewDir=normalize(-eye);
        float glancing=dot(viewDir,normalize(vec3(cos(a),sin(a),-.25)));
        float crest=sin(18.*z+3.4*cos(a)*cos(a)+.84*sin(a)-2.*age
          +lateral*1.6*sin(a*3.+(z*10.-age*4.8)*.53));
        float coat=.6*crest+.19*furrow+.28*fibre+.095*fine+.19*glancing;
        float shine=.21*smoothstep(.48,.79,coat)+.46*smoothstep(.78,.93,coat);
        float rim=smoothstep(.86,.99,crest+.055*furrow+.033*fine)
                 *smoothstep(.0,.56,warp+.26*fibre);
        float bead=smoothstep(.69,.86,fine+.19*fibre)*smoothstep(.1,.7,crest);
        vec3 gleam=mix(vec3(1.,.75,.61),vec3(.85,.79,1.),lateral);
        c+=gleam*focus*(shine+.23*bead+.29*rim);
        gl_FragColor=vec4(c,1.);
      }`}),q=new L(new G(1,1,64,128),B);q.frustumCulled=!1,l.add(q);const b=new G(1,1,10,24),f=new ne;f.setIndex(b.index),f.setAttribute("position",b.attributes.position),f.setAttribute("uv",b.attributes.uv);const z=O.flatMap(([e,a,o,D])=>[e,a,o,D,e,a,o,-D]);f.setAttribute("anchor",new ie(new Float32Array(z),4)),f.instanceCount=z.length/4;const A=new L(f,new T({uniforms:{age:d,lateral:i},transparent:!0,depthWrite:!1,side:R,forceSinglePass:!0,vertexShader:`${m}
      attribute vec4 anchor;
      varying vec3 normalView,eye;
      varying float opacity;
      void main(){
        float z=anchor.x,turn=(1.-lateral)*1.57079633;
        float ignored;
        vec3 a=wall(turn+anchor.y,z,ignored);
        vec3 b=wall(turn+3.14159265+anchor.z,z+.036*sin(z*16.),ignored);
        float distanceLeft=z+cameraPosition.z;
        float pull=1.-smoothstep(.19,.42,distanceLeft);
        float recoil=smoothstep(0.,.19,.19-distanceLeft);
        float cut=.5+.09*sin(z*12.);
        float end=mix(cut,step(anchor.w,0.),recoil);
        float u=mix(step(anchor.w,0.),end,uv.y);
        float arch=4.*u*(1.-u);
        vec3 drag=vec3(.014*sin(z*31.+age*4.),-.022*(1.-pull),-.126*pull);
        vec3 p=mix(a,b,u)+arch*drag;
        vec3 tangent=normalize(b-a+4.*(1.-2.*u)*drag);
        vec3 side=normalize(cross(tangent,vec3(0.,0.,1.)));
        float angle=uv.x*6.2831853;
        vec3 n=side*cos(angle)+cross(tangent,side)*sin(angle);
        float root=pow(1.-uv.y,7.);
        // Sink the meniscus into the mesh so its open rim stays buried.
        p.xy+=normalize(mix(a,b,step(anchor.w,0.)).xy)*.012*root;
        float bead=exp(-180.*pow(abs(uv.y-.89),2.));
        float width=abs(anchor.w)*(1.09+2.1*root+.17*sin(23.*u+age*5.+z*8.)
          -.52*pull*arch+bead*(.48+2.38*recoil));
        width*=1.-smoothstep(.93,1.,uv.y)*min(1.,recoil*8.);
        normalView=normalMatrix*n;
        eye=(modelViewMatrix*vec4(p+n*width,1.)).xyz;
        opacity=(1.-smoothstep(.46,.86,recoil))*(1.-smoothstep(.39,.84,distanceLeft));
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`uniform float lateral;
      varying vec3 normalView,eye;
      varying float opacity;
      void main(){
        vec3 n=normalize(normalView),v=normalize(-eye);
        float edge=pow(1.-abs(dot(n,v)),2.);
        float glint=pow(max(0.,dot(n,normalize(v+vec3(-.72,.41,.13)))),10.);
        vec3 tint=mix(vec3(.96,.54,.42),vec3(.81,.64,.97),lateral);
        vec3 c=mix(tint,vec3(1.,.94,.83),min(1.,glint+.46*edge));
        gl_FragColor=vec4(c,opacity*(.25+.39*edge+.53*glint));
      }`}));A.frustumCulled=!1,l.add(A);const j=new T({vertexColors:!0,side:R,vertexShader:`varying vec3 enamel; varying vec3 eye;
      void main(){
        enamel=color;
        eye=(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`varying vec3 enamel; varying vec3 eye;
      void main(){
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        float f=dot(n,normalize(vec3(-.4,.51,.7)-eye));
        float shade=.29+.35*smoothstep(.03,.13,f)+.36*smoothstep(.57,.72,f);
        gl_FragColor=vec4(enamel*mix(vec3(.69,.51,.74),vec3(1.,.92,.82),shade)
          *shade*(1.-smoothstep(.21,.89,length(eye))),1.);
      }`}),y=new re(.019,1,10,9),h=y.attributes.position,c=new le(new Float32Array(h.count*3),3);y.setAttribute("color",c);for(let e=0;e<h.count;e++){const a=h.getY(e)+.5,o=W.smoothstep(a+.06*Math.cos(e*11),.06,.76);c.setXYZ(e,.19+.76*o,.034+.75*o,.026+.58*o),h.setX(e,h.getX(e)*(1.25+.32*Math.sin(a*4))+.012*a*a),h.setZ(e,h.getZ(e)-.074*a*a),h.setY(e,a-1.6*(1-W.smoothstep(a,0,.37)))}y.computeVertexNormals();const x=new ce(y,j,60);x.frustumCulled=!1,l.add(x);const P=new ve(1440,810),S=new L(new G(2,2),new T({uniforms:{age:d,lateral:i,hits:{value:new I(_[0],_[2],_[4]).addScalar(.045)},inside:{value:P.texture}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D inside;uniform float age,lateral;
      uniform vec3 hits;
      float cleared=0.;
      float grain(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float mist(vec2 p){
        vec2 i=floor(p),u=fract(p);
        u=u*u*(3.-2.*u);
        return mix(mix(grain(i),grain(i+vec2(1,0)),u.x),
                   mix(grain(i+vec2(0,1)),grain(i+1.),u.x),u.y);
      }
      // Breath blooms outwards. The microtexture stays fixed to the glass.
      vec3 condense(vec3 sceneColor){
        vec2 p=(st-mix(vec2(.39,.54),vec2(.62,.46),lateral))*vec2(1.78,1.);
        float cloud=mist(p*5.)+.48*mist(p*17.)+.2*mist(p*51.);
        float front=age-.27-.48*length(p)+.21*(cloud-.85);
        float coverage=smoothstep(0.,.31,front)*(1.-smoothstep(1.22,1.98,age));
        float beads=mist(st*vec2(550.,310.));
        float density=coverage*(.53+.39*cloud+.19*(beads-.5))*(1.-cleared);
        vec2 r=vec2(.008,.014)*density;
        vec3 scatter=(texture2D(inside,st+r).rgb+texture2D(inside,st-r).rgb
                    +texture2D(inside,st+vec2(-r.x,r.y)).rgb+texture2D(inside,st+vec2(r.x,-r.y)).rgb)*.25;
        vec3 light=mix(vec3(.86,.64,.59),vec3(.73,.65,.85),lateral);
        return mix(sceneColor,scatter,.65*density)*(1.-.33*density)
             +light*density*(.207+.092*beads+.07*smoothstep(.72,.98,beads));
      }
      // A pinned trail narrows behind a moving bead. Work in visor space,
      // with the aspect ratio removed, so head roll only affects the view below.
      void splash(inout vec3 lens,vec2 origin,float r,float elapsed,float slant){
        if(elapsed<=0.)return;
        vec2 p=(st-origin)*vec2(1.77778,1.);
        float slide=smoothstep(.04,1.04,elapsed);
        float fall=slide*(.19+2.6*r);
        float spread=smoothstep(0.,.042,elapsed)+.23*exp(-elapsed*15.)*sin(elapsed*48.);
        float radius=r*max(.025,spread);
        p.x+=slant*p.y+.004*sin(p.y*49.);
        vec2 q=vec2(p.x,p.y+fall)/radius;
        q.y*=.86-.18*slide;
        q.x*=1.+.23*clamp(q.y,-.8,1.);
        float d=length(q)+.048*sin(6.*q.x+q.y)*cos(q.y*4.);
        float trail=length(vec2(p.x,p.y-clamp(p.y,-fall,0.)))/radius;
        float neck=.23+.32*smoothstep(0.,.05,-p.y)+.07*sin(114.*p.y);
        // The bead wipes a wider swath than the residual liquid film.
        float width=.89+.09*sin(77.*p.y)+.08*cos(115.*p.y);
        cleared=max(cleared,1.-smoothstep(width-.16,width+.08,trail));
        float film=(1.-smoothstep(.0,neck,trail))*.57;
        float h=1.-smoothstep(.18,1.,d);
        if(h+film>lens.z)lens=vec3(mix(vec2(p.x/radius,0.),q,smoothstep(.0,.4,h)),h+film);
      }
      void spray(inout vec3 lens,vec2 pos,float size,float hit,float dir){
        float t=age-hit;
        if(t<=0.)return;
        splash(lens,pos,size,t,dir);
        splash(lens,pos+size*vec2(1.45,.81),size*.31,t-.013,dir*.4);
        splash(lens,pos+size*vec2(2.1,1.48),size*.14,t-.021,-dir);
        splash(lens,pos-size*vec2(1.05,1.27),size*.22,t-.03,dir);
      }
      void main(){
        vec2 d=st-.5;
        float vignette=length(d*vec2(1.13,1.56));
        float pressure=exp(-110.*(age-.75)*(age-.75));
        float dark=smoothstep(1.47,2.1,age);
        float edge=smoothstep(.35,1.01,vignette+.19*pressure);
        vec2 blur=d*(.012+.036*pressure);
        vec3 c=texture2D(inside,st).rgb;
        vec3 streak=(texture2D(inside,st-blur).rgb+texture2D(inside,st+blur).rgb)*.5;
        c=mix(c,streak,.5*edge+.2*pressure);
        vec3 lens=vec3(0.);
        spray(lens,mix(vec2(.365,.68),vec2(.65,.65),lateral),.054,hits.x,-.14);
        spray(lens,mix(vec2(.721,.49),vec2(.29,.57),lateral),.076,hits.y,.21);
        spray(lens,mix(vec2(.445,.34),vec2(.57,.33),lateral),.039,hits.z,-.24);
        c=condense(c);
        if(lens.z>0.){
          vec2 n=lens.xy;
          float mask=smoothstep(.015,.22,lens.z);
          vec2 bent=st-n*vec2(.035,.058)*(.58+.42*lens.z);
          vec3 refracted=texture2D(inside,bent).rgb;
          float rim=smoothstep(.44,.9,length(n));
          float gloss=exp(-19.*dot(n-vec2(-.31,.45),n-vec2(-.31,.45)));
          float glint=exp(-68.*dot(n-vec2(-.2,.51),n-vec2(-.2,.51)));
          vec3 tint=mix(vec3(1.,.72,.56),vec3(.8,.71,1.),lateral);
          refracted=refracted*(1.07-.43*rim)+tint*(.044+.24*gloss+.82*glint
                     +.44*rim*max(0.,-n.y+.24*n.x));
          c=mix(c,refracted,mask);
        }
        c*=1.-edge*.73;
        c=mix(c,vec3(.023,.002,.013),smoothstep(.74,1.09,dark*1.12+vignette*.75));
        gl_FragColor=vec4(c,smoothstep(.22,.47,age));
      }`}));S.frustumCulled=!1;const t=new fe,M=new I(0,0,1);return(e,a,o,D,w,J)=>{i.value=w?1:0;const u=a-K,X=v=>v<-.07?0:v>.07?v:(v+.07)**2/.28,n=d.value=u-X(u-E)+X(u-E-H),Y=r(u,.22,.55),Z=r(u,1.07,1.46),V=r(u,.52,.71)*(1-r(u,1.08,1.33));if(n<2.1){const v=r(n,.34,.62)*(1-r(n,.63,.94)),F=w?30:20;x.count=F*2;for(let p=0;p<x.count;p++){const k=p%2?1:-1,C=Math.floor(p/F),g=(Math.floor(p%F/2)+.5+.19*k)/(F/4)-1,Q=.031*Math.sin(g*5+C*2)+.018*g,U=(v-V*(.44+.04*Math.sin(u*44)))*(.74+.26*Math.sin(g*3+k+C));if(t.position.set(.32*g+.009*Math.sin(p*13),Q+k*(.247-.025*C-.055*U)*Math.sqrt(1-g*g),-.04-.15*g*g-.25*C+.041*Math.sin(p*78)),t.rotation.z=(k===1?Math.PI:0)-k*g*.49+.27*Math.sin(p*34)+.18*C,t.scale.set(.9+.2*Math.cos(p*54),.126+.043*Math.sin(p*9.17)+.068*U+.023*Math.cos(g*7+k),1),w){const{x:ee,y:te}=t.position,$=.48*Math.sin(-t.position.z*4-n)+.17;t.position.set(-te,ee*.89,t.position.z),t.position.applyAxisAngle(M,$),t.rotation.z+=$,t.rotation.z+=Math.PI/2+.18*Math.sin(n*8+C),t.scale.multiply(new I(.69,1.14,1))}else t.scale.multiply(new I(1.58,.85,1.3));t.updateMatrix(),x.setMatrixAt(p,t.matrix)}x.instanceMatrix.needsUpdate=!0,s.position.set(.017*Math.sin(n*7),.008*Math.sin(n*11),.49-N(n)),s.position.x+=V*.002*Math.sin(u*41),s.rotation.z=V*.012*Math.sin(u*26)+(w?-1:1)*(.18*r(n,.28,.84)-.34*r(n,.93,1.74)+.031*Math.sin(n*17)),e.setRenderTarget(P),e.clear(),e.render(l,s),Y>0&&Z<1&&(e.clearDepth(),J(Y,V,Z)),e.setRenderTarget(null)}if(n<.47){const v=o.material.uniforms;v.passage.value=P.texture,v.entry.value=r(n,.06,.17),v.through.value=r(n,.18,.42),e.render(o,D),v.entry.value=v.through.value=0}n>.22&&e.render(S,s)}}export{de as a,H as j,me as s};
