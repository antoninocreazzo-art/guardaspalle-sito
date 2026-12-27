var GuardaspalleMotore=(()=>{var Rs=Object.defineProperty;var df=Object.getOwnPropertyDescriptor;var pf=Object.getOwnPropertyNames;var hf=Object.prototype.hasOwnProperty;var mf=(a,t)=>{for(var n in t)Rs(a,n,{get:t[n],enumerable:!0})},gf=(a,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of pf(t))!hf.call(a,e)&&e!==n&&Rs(a,e,{get:()=>t[e],enumerable:!(i=df(t,e))||i.enumerable});return a};var bf=a=>gf(Rs({},"__esModule",{value:!0}),a);var Am={};mf(Am,{chiedi:()=>wm,informazioni:()=>zm,piano:()=>Nm});typeof Math.imul=="undefined"&&(Math.imul=function(t,n){return(t&4294901760)*(n&65535)+(t&65535)*(n|0)|0});typeof ArrayBuffer.isView=="undefined"&&(ArrayBuffer.isView=function(a){return a!=null&&a.__proto__!=null&&a.__proto__.__proto__===Int8Array.prototype.__proto__});typeof Array.prototype.fill=="undefined"&&Object.defineProperty(Array.prototype,"fill",{value:function(a){if(this==null)throw new TypeError("this is null or not defined");for(var t=Object(this),n=t.length>>>0,i=arguments[1],e=i>>0,r=e<0?Math.max(n+e,0):Math.min(e,n),o=arguments[2],s=o===void 0?n:o>>0,c=s<0?Math.max(n+s,0):Math.min(s,n);r<c;)t[r]=a,r++;return t}});[Int8Array,Int16Array,Uint16Array,Int32Array,Float32Array,Float64Array].forEach(function(a){typeof a.prototype.fill=="undefined"&&Object.defineProperty(a.prototype,"fill",{value:Array.prototype.fill})});typeof Math.clz32=="undefined"&&(Math.clz32=function(a,t){return function(n){var i=n>>>0;return i===0?32:31-(a(i)/t|0)|0}}(Math.log,Math.LN2));typeof String.prototype.endsWith=="undefined"&&Object.defineProperty(String.prototype,"endsWith",{value:function(a,t){var n=this.toString();(t===void 0||t>n.length)&&(t=n.length),t-=a.length;var i=n.indexOf(a,t);return i!==-1&&i===t}});typeof String.prototype.startsWith=="undefined"&&Object.defineProperty(String.prototype,"startsWith",{value:function(a,t){return t=t||0,this.lastIndexOf(a,t)===t}});var Y=Math.imul,Ks=ArrayBuffer.isView,zc=Math.clz32,si=class{},hn=class{},li=class{},ci=class extends Error{static g9(){var t=Ar(this,Error,[null]);return Ir(t),rc(t),t}static i(t){var n=Ar(this,Error,[t]);return Ir(n,t),rc(n),n}},Ne=class extends ci{static g(t){var n=this.i(t);return Rt(n,n.f_1),n}},ze=class{constructor(t){this.p1_1=t}d1(){return this.p1_1.d1()}},Ee=class{constructor(t){this.w1_1=t}d1(){return this.w1_1.d1()}},xe=class{},N=class{},Yt=class{},$t=class{},wa=class{},At=class{},ca=class{},ke=class{},Ut=class a{constructor(t,n){this.g2_1=t,this.h2_1=n}i2(t){return jn(this.h2_1,t.h2_1)}d(t){return this.i2(t instanceof a?t:S())}equals(t){return this===t}hashCode(){return ov(this)}toString(){return this.g2_1}},Ae=class{constructor(){Hs=this,this.j2_1=new b(0,-2147483648),this.k2_1=new b(-1,2147483647),this.l2_1=8,this.m2_1=64}},b=class a extends li{constructor(t,n){Df(),super(),this.n2_1=t,this.o2_1=n}p2(t){return Pr(this,t)}d(t){return this.p2(t instanceof a?t:S())}toString(){return Ws(this,10)}equals(t){var n;return t instanceof a?n=W(this,t):n=!1,n}hashCode(){return $f(this)}valueOf(){return On(this)}},qa=class{},Ie=class{constructor(){Qs=this;var t=this;t.k3_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}},Ce=class{constructor(){Zs=this;var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",n=new Int32Array(128),i=0,e=P(t)-1|0;if(i<=e)do{var r=i;i=i+1|0;var o=Q(t,r);n[_a(o)]=r}while(i<=e);var s="hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD",c=Fs(s,n,222),u=new Int32Array(c.length),_=0,f=c.length-1|0;if(_<=f)do{var v=_;_=_+1|0,v===0?u[v]=c[v]:u[v]=u[v-1|0]+c[v]|0}while(_<=f);this.l3_1=u;var p="aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqDL";this.m3_1=Fs(p,n,222);var h="GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4gB";this.n3_1=Fs(h,n,222)}},Pa=class{},Be=class{toString(){return"kotlin.Unit"}},Ga=class{static s3(t){return Ti(this,t)}y1(t){var n;t:{var i;if(g(this,N)?i=this.g1():i=!1,i){n=!1;break t}for(var e=this.d1();e.e1();){var r=e.f1();if(T(r,t)){n=!0;break t}}n=!1}return n}z1(t){var n;t:{var i;if(g(t,N)?i=t.g1():i=!1,i){n=!0;break t}for(var e=t.d1();e.e1();){var r=e.f1();if(!this.y1(r)){n=!1;break t}}n=!0}return n}g1(){return this.j1()===0}toString(){return ea(this,", ","[","]",l,l,yd(this))}toArray(){return l1(this)}},mn=class extends Ga{static r3(){return this.s3()}m1(t){this.t3();for(var n=!1,i=t.d1();i.e1();){var e=i.f1();this.t(e)&&(n=!0)}return n}u3(t){this.t3();var n=g(this,ca)?this:S();return Gd(n,Kv(t))}toJSON(){return this.toArray()}t3(){}},ui=class{constructor(t,n){$c(this,n),this.x3_1=t,this.v3_1=0,this.w3_1=-1}e1(){return this.v3_1<this.x3_1.j1()}f1(){if(!this.e1())throw rt.y3();var t=this,n=this.v3_1;return this.v3_1=n+1|0,t.w3_1=n,this.x3_1.h1(this.w3_1)}z3(){if(this.w3_1===-1){var t="Call next() or previous() before removing element from the iterator.";throw Ta.w2(w(t))}this.x3_1.b4(this.w3_1),this.v3_1=this.w3_1,this.w3_1=-1}},Se=class extends ui{constructor(t,n,i){i===l&&(i={}),i.f4_1=t,super(t,i),La.g4(n,this.f4_1.j1()),this.v3_1=n}},_i=class extends mn{static h4(){var t=this.r3();return t.a4_1=0,t}t(t){return this.t3(),this.i4(this.j1(),t),!0}d1(){return new ui(this)}y1(t){return this.j4(t)>=0}j4(t){var n;t:{for(var i=0,e=this.d1();e.e1();){var r=e.f1();if(T(r,t)){n=i;break t}i=i+1|0}n=-1}return n}k1(t){return new Se(this,t)}equals(t){return t===this?!0:t!=null&&g(t,Yt)?La.k4(this,t):!1}hashCode(){return La.l4(this)}},fi=class{static t4(){var t=Ti(this);return t.r4_1=null,t.s4_1=null,t}c2(t){return hc(this,t)!=null}y4(t){if(!(t!=null&&g(t,wa)))return!1;var n=t.a2(),i=t.b2(),e=(g(this,At)?this:S()).d2(n);if(!T(i,e))return!1;var r;return e==null?r=!(g(this,At)?this:S()).c2(n):r=!1,!r}equals(t){if(t===this)return!0;if(!(t!=null&&g(t,At))||this.j1()!==t.j1())return!1;var n=t.f2(),i;t:{var e;if(g(n,N)?e=n.g1():e=!1,e){i=!0;break t}for(var r=n.d1();r.e1();){var o=r.f1();if(!this.y4(o)){i=!1;break t}}i=!0}return i}d2(t){var n=hc(this,t);return n==null?null:n.b2()}hashCode(){return K(this.f2())}g1(){return this.j1()===0}j1(){return this.f2().j1()}e2(){if(this.r4_1==null){var t=this;t.r4_1=Ze.bc(this)}return ia(this.r4_1)}toString(){var t=this.f2();return ea(t,", ","{","}",l,l,Rd(this))}},vi=class extends fi{static q4(){var t=this.t4();return t.o4_1=null,t.p4_1=null,t}u4(){return Oe.w4(this)}e2(){var t=this.o4_1,n;if(t==null){var i=this.u4();this.o4_1=i,n=i}else n=t;return n}t3(){}},Ra=class extends mn{static z4(){return this.r3()}equals(t){return t===this?!0:t!=null&&g(t,$t)?Si.a5(this,t):!1}hashCode(){return Si.b5(this)}},ye=class{constructor(){Vs=this;var t=this,n=E.s(0);n.r_1=!0,t.c5_1=n}},qn=class{},E=class extends _i{static j3(t){ge();var n=this.h4();return n.q_1=t,n.r_1=!1,n}static i1(){ge();var t=[];return this.j3(t)}static s(t){ge();var n=[],i=this.j3(n);if(!(t>=0)){var e="Negative initial capacity: "+t;throw k.o(w(e))}return i}static l1(t){ge();var n=dl(t);return this.j3(n)}j1(){return this.q_1.length}h1(t){var n=this.q_1[Ms(this,t)];return n==null||n!=null?n:S()}o3(t,n){this.t3(),Ms(this,t);var i=this.q_1[t];this.q_1[t]=n;var e=i;return e==null||e!=null?e:S()}t(t){return this.t3(),this.q_1.push(t),this.a4_1=this.a4_1+1|0,!0}i4(t,n){this.t3(),this.q_1.splice(Gv(this,t),0,n),this.a4_1=this.a4_1+1|0}m1(t){if(this.t3(),t.g1())return!1;for(var n=Hv(this,t.j1()),i=0,e=t.d1();e.e1();){var r=e.f1(),o=i;i=o+1|0;var s=jv(o);this.q_1[n+s|0]=r}return this.a4_1=this.a4_1+1|0,!0}b4(t){this.t3(),Ms(this,t),this.a4_1=this.a4_1+1|0;var n;return t===k1(this)?n=this.q_1.pop():n=this.q_1.splice(t,1)[0],n}j4(t){return If(this.q_1,t)}toString(){return iv(this.q_1)}e5(){return[].slice.call(this.q_1)}toArray(){return this.e5()}t3(){if(this.r_1)throw ua.i5()}},it=class extends vi{static p5(t){var n=this.q4();return Zv(n),n.n5_1=t,n}static q5(){return this.p5(Na.b6())}static c6(t,n){return this.p5(Na.d6(t,n))}static e6(t){return this.c6(t,1)}static f6(t){return this.p5(Na.g6(t))}c2(t){return this.n5_1.h6(t)}u4(){return qe.j6(this.n5_1)}f2(){var t=this.o5_1,n;if(t==null){var i=Re.l6(this.n5_1);this.o5_1=i,n=i}else n=t;return n}d2(t){return this.n5_1.d2(t)}x4(t,n){return this.n5_1.x4(t,n)}j1(){return this.n5_1.j1()}},qe=class extends Ra{static j6(t){var n=this.z4();return n.i6_1=t,n}j1(){return this.i6_1.j1()}g1(){return this.i6_1.j1()===0}y1(t){return this.i6_1.h6(t)}t(t){throw ua.i5()}m1(t){throw ua.i5()}d1(){return this.i6_1.m6()}t3(){return this.i6_1.n6()}},Pe=class extends Ra{static p6(t){var n=this.z4();return n.o6_1=t,n}j1(){return this.o6_1.j1()}g1(){return this.o6_1.j1()===0}r6(t){return this.o6_1.t6(t)}y1(t){return t!=null&&g(t,wa)?this.r6(t!=null&&g(t,wa)?t:S()):!1}s6(t){throw ua.i5()}t(t){return this.s6(t!=null&&g(t,wa)?t:S())}m1(t){throw ua.i5()}z1(t){return this.o6_1.u6(t)}t3(){return this.o6_1.n6()}},Re=class extends Pe{static l6(t){return this.p6(t)}d1(){return this.o6_1.q6()}},Te=class{constructor(t){this.v6_1=t}e1(){return this.v6_1.e1()}f1(){return this.v6_1.f1().a2()}z3(){return this.v6_1.z3()}},Oe=class extends Ra{static w4(t){var n=this.z4();return n.v4_1=t,n}w6(t){throw ua.x6("Add is not supported on keys")}t(t){return this.w6(t==null||t!=null?t:S())}h6(t){return this.v4_1.c2(t)}y1(t){return t==null||t!=null?this.h6(t==null||t!=null?t:S()):!1}d1(){var t=this.v4_1.f2().d1();return new Te(t)}j1(){return this.v4_1.j1()}t3(){return this.v4_1.t3()}},Wt=class extends Ra{static y6(t){var n=this.z4();return n.x1_1=t,n}static z6(){return this.y6(Na.b6())}static a7(t){for(var n=this.y6(Na.b7(t.j1())),i=t.d1();i.e1();){var e=i.f1();n.x1_1.x4(e,!0)}return n}static c7(t,n){return this.y6(Na.d6(t,n))}static d7(t){return this.c7(t,1)}t(t){return this.x1_1.x4(t,!0)==null}e7(){this.x1_1.e7()}y1(t){return this.x1_1.h6(t)}g1(){return this.x1_1.j1()===0}d1(){return this.x1_1.m6()}j1(){return this.x1_1.j1()}},Le=class{constructor(){this.q7_1=-1640531527,this.r7_1=8,this.s7_1=2,this.t7_1=-1}},di=class{constructor(t){this.u7_1=t,this.v7_1=0,this.w7_1=-1,this.x7_1=this.u7_1.y5_1,this.y7()}y7(){for(;this.v7_1<this.u7_1.w5_1&&this.u7_1.t5_1[this.v7_1]<0;)this.v7_1=this.v7_1+1|0}e1(){return this.v7_1<this.u7_1.w5_1}z3(){if(this.z7(),this.w7_1===-1){var t="Call next() before removing element from the iterator.";throw Ta.w2(w(t))}this.u7_1.n6(),td(this.u7_1,this.w7_1),this.w7_1=-1,this.x7_1=this.u7_1.y5_1}z7(){if(this.u7_1.y5_1!==this.x7_1)throw Pn.a8()}},Fe=class extends di{f1(){if(this.z7(),this.v7_1>=this.u7_1.w5_1)throw rt.y3();var t=this,n=this.v7_1;this.v7_1=n+1|0,t.w7_1=n;var i=this.u7_1.r5_1[this.w7_1];return this.y7(),i}},Me=class extends di{f1(){if(this.z7(),this.v7_1>=this.u7_1.w5_1)throw rt.y3();var t=this,n=this.v7_1;this.v7_1=n+1|0,t.w7_1=n;var i=new je(this.u7_1,this.w7_1);return this.y7(),i}j8(){if(this.v7_1>=this.u7_1.w5_1)throw rt.y3();var t=this,n=this.v7_1;this.v7_1=n+1|0,t.w7_1=n;var i=this.u7_1.r5_1[this.w7_1],e=i==null?null:K(i),r=e==null?0:e,o=ia(this.u7_1.s5_1)[this.w7_1],s=o==null?null:K(o),c=r^(s==null?0:s);return this.y7(),c}k8(t){if(this.v7_1>=this.u7_1.w5_1)throw rt.y3();var n=this,i=this.v7_1;this.v7_1=i+1|0,n.w7_1=i;var e=this.u7_1.r5_1[this.w7_1];T(e,this.u7_1)?t.m8("(this Map)"):t.l8(e),t.n8(61);var r=ia(this.u7_1.s5_1)[this.w7_1];T(r,this.u7_1)?t.m8("(this Map)"):t.l8(r),this.y7()}},je=class{constructor(t,n){this.j7_1=t,this.k7_1=n,this.l7_1=this.j7_1.y5_1}a2(){return J0(this),this.j7_1.r5_1[this.k7_1]}b2(){return J0(this),ia(this.j7_1.s5_1)[this.k7_1]}equals(t){var n,i;return t!=null&&g(t,wa)?i=T(t.a2(),this.a2()):i=!1,i?n=T(t.b2(),this.b2()):n=!1,n}hashCode(){var t=this.a2(),n=t==null?null:K(t),i=n==null?0:n,e=this.b2(),r=e==null?null:K(e);return i^(r==null?0:r)}toString(){return na(this.a2())+"="+na(this.b2())}},Ue=class{};function wf(a){var t;t:{var n;if(g(a,N)?n=a.g1():n=!1,n){t=!0;break t}for(var i=a.d1();i.e1();){var e=i.f1(),r=e,o;if(r!=null&&g(r,wa)?o=this.r8(r):o=!1,!o){t=!1;break t}}t=!0}return t}var Na=class{static o8(t,n,i,e,r,o){var s=Ti(this);return s.r5_1=t,s.s5_1=n,s.t5_1=i,s.u5_1=e,s.v5_1=r,s.w5_1=o,s.x5_1=v1(Bi,ya(s)),s.y5_1=0,s.z5_1=0,s.a6_1=!1,s}j1(){return this.z5_1}static b6(){return this.b7(8)}static b7(t){return this.o8(u1(t),null,new Int32Array(t),new Int32Array(f1(Bi,t)),2,0)}static g6(t){var n=this.b7(t.j1());return n.p8(t),n}static d6(t,n){var i=this.b7(t);if(!(n>0)){var e="Non-positive load factor: "+n;throw k.o(w(e))}return i}d2(t){var n=js(this,t);return n<0?null:ia(this.s5_1)[n]}h6(t){return js(this,t)>=0}x4(t,n){var i=g1(this,t),e=p1(this);if(i<0){var r=e[(-i|0)-1|0];return e[(-i|0)-1|0]=n,r}else return e[i]=n,null}p8(t){this.n6(),ed(this,t.f2())}e7(){this.n6();var t=0,n=this.w5_1-1|0;if(t<=n)do{var i=t;t=t+1|0;var e=this.t5_1[i];e>=0&&(this.u5_1[e]=0,this.t5_1[i]=-1)}while(i!==n);Cr(this.r5_1,0,this.w5_1);var r=this.s5_1;r==null||Cr(r,0,this.w5_1),this.z5_1=0,this.w5_1=0,Rr(this)}equals(t){var n;if(t===this)n=!0;else{var i;t!=null&&g(t,At)?i=nd(this,t):i=!1,n=i}return n}hashCode(){for(var t=0,n=this.q6();n.e1();)t=t+n.j8()|0;return t}toString(){var t=Qt.q8(2+Y(this.z5_1,3)|0);t.m8("{");for(var n=0,i=this.q6();i.e1();)n>0&&t.m8(", "),i.k8(t),n=n+1|0;return t.m8("}"),t.toString()}n6(){if(this.a6_1)throw ua.i5()}t6(t){var n=js(this,t.a2());return n<0?!1:T(ia(this.s5_1)[n],t.b2())}r8(t){return this.t6(g(t,wa)?t:S())}m6(){return new Fe(this)}q6(){return new Me(this)}},ta=class extends it{static y8(){var t=this.q5();return t}static z8(t){var n=this.e6(t);return n}static a9(t){var n=this.f6(t);return n}t3(){return this.n5_1.n6()}},Xt=class extends Wt{static n1(){var t=this.z6();return t}static o1(t){var n=this.a7(t);return n}static b9(t,n){var i=this.c7(t,n);return i}static v(t){return this.b9(t,1)}t3(){return this.x1_1.n6()}},gn=class extends Error{static c9(){var t=Ar(this,Error,[null]);return Ir(t),$0(t),t}static s2(t){var n=Ar(this,Error,[t]);return Ir(n,t),$0(n),n}},Dt=class extends gn{static e9(){var t=this.c9();return ic(t),t}static o7(t){var n=this.s2(t);return ic(n),n}},k=class extends Dt{static d9(){var t=this.e9();return tc(t),t}static o(t){var n=this.o7(t);return tc(n),n}},Ta=class extends Dt{static f9(){var t=this.e9();return ac(t),t}static w2(t){var n=this.o7(t);return ac(n),n}},ua=class extends Dt{static i5(){var t=this.e9();return nc(t),t}static x6(t){var n=this.o7(t);return nc(n),n}},rt=class extends Dt{static y3(){var t=this.e9();return ec(t),t}static z(t){var n=this.o7(t);return ec(n),n}},Gt=class extends Dt{static k9(){var t=this.e9();return oc(t),t}static l9(t){var n=this.o7(t);return oc(n),n}},pi=class extends k{static q9(){var t=this.d9();return sc(t),t}static r9(t){var n=this.o(t);return sc(n),n}},hi=class extends Dt{static v9(){var t=this.e9();return lc(t),t}static w9(t){var n=this.o7(t);return lc(n),n}},Pn=class extends Dt{static a8(){var t=this.e9();return cc(t),t}static i7(t){var n=this.o7(t);return cc(n),n}},mi=class extends Dt{static a3(){var t=this.e9();return rd(t),t}},gi=class extends Dt{static e3(){var t=this.e9();return od(t),t}},bi=class extends Dt{static i3(){var t=this.e9();return sd(t),t}},wi=class{},Ni=class{},zi=class extends gn{static z9(t){var n=this.s2(t);return Rt(n,n.y9_1),n}static aa(){return this.z9(null)}},Qt=class{static ba(t){var n=Ti(this);return n.a1_1=t,n}static q8(t){return this.b1()}static b1(){return this.ba("")}a(){return this.a1_1.length}b(t){var n=this.a1_1,i;if(0<=t&&t<=(P(n)-1|0))i=Pt(n,t);else throw Gt.l9("index: "+t+", length: "+this.a()+"}");return i}c(t,n){return Zt(this.a1_1,t,n)}n8(t){return this.a1_1=this.a1_1+aa(t),this}c1(t){return this.a1_1=this.a1_1+na(t),this}ca(t,n,i){return this.da(t==null?"null":t,n,i)}l8(t){return this.a1_1=this.a1_1+na(t),this}m8(t){var n=this,i=this.a1_1;return n.a1_1=i+(t==null?"null":t),this}toString(){return this.a1_1}da(t,n,i){var e=w(t);return La.ea(n,i,e.length),this.a1_1=this.a1_1+Zt(e,n,i),this}},De=class{constructor(){$s=this,this.fa_1=new RegExp("[\\\\^$*+?.()|[\\]{}]","g"),this.ga_1=new RegExp("[\\\\$]","g"),this.ha_1=new RegExp("\\$","g")}ia(t){var n=this.fa_1;return t.replace(n,"\\$&")}ja(t){var n=this.ha_1;return t.replace(n,"$$$$")}},R=class{static qa(t,n){Ha();var i=Ti(this);return i.ka_1=t,i.la_1=Ri(n),i.ma_1=new RegExp(t,md(n,"gu")),i.na_1=null,i.oa_1=null,i}static ra(t,n){return Ha(),this.qa(t,Un(n))}static sa(t){return Ha(),this.qa(t,Fa())}ta(t){uc(this.ma_1);var n=this.ma_1.exec(w(t));return n!=null&&n.index===0&&this.ma_1.lastIndex===P(t)}ua(t){return uc(this.ma_1),this.ma_1.test(w(t))}pa(t,n){if(n<0||n>P(t))throw Gt.l9("Start index out of bounds: "+n+", input length: "+P(t));return z1(this.ma_1,w(t),n,this.ma_1)}va(t,n,i){return n=n===l?0:n,i===l?this.pa(t,n):i.pa.call(this,t,n)}wa(t,n){if(n<0||n>P(t))throw Gt.l9("Start index out of bounds: "+n+", input length: "+P(t));var i=fd(this,t,n);return Wd(i,vd)}xa(t,n,i){return n=n===l?0:n,i===l?this.wa(t,n):i.wa.call(this,t,n)}ya(t,n){if(!an(n,92)&&!an(n,36)){var i=w(t),e=this.ma_1;return i.replace(e,n)}return this.za(t,dd(n))}za(t,n){var i=this.va(t);if(i==null)return w(t);var e=0,r=P(t),o=Qt.q8(r);do{var s=ia(i);o.ca(t,e,s.ab().eb()),o.c1(n(s)),e=s.ab().fb()+1|0,i=s.f1()}while(e<r&&i!=null);return e<r&&o.ca(t,e,r),o.toString()}gb(t,n){ql(n);for(var i=this.xa(t),e=n===0?i:jf(i,n-1|0),r=E.i1(),o=0,s=e.d1();s.e1();){var c=s.f1();r.t(w(Oa(t,o,c.ab().eb()))),o=c.ab().fb()+1|0}return r.t(w(Oa(t,o,P(t)))),r}toString(){return this.ma_1.toString()}},Ei=class extends Ut{constructor(t,n,i){super(t,n),this.jb_1=i}},xi=class a{constructor(t){this.lb_1=t}toString(){return"MatchGroup(value="+this.lb_1+")"}hashCode(){return D(this.lb_1)}equals(t){return this===t?!0:!(!(t instanceof a)||this.lb_1!==t.lb_1)}},ki=class{},Ke=class extends Ga{static wb(t,n,i){return i===l&&(i={}),i.nb_1=t,i.ob_1=n,this.s3(i)}j1(){return this.nb_1.length}d1(){var t=Pf(Od(this));return qr(t,Ed(this)).d1()}h1(t){var n=this.nb_1[t],i;return n==null?i=null:i=new xi(n),i}mb(t){var n=this.nb_1.groups,i;if(n==null)throw k.o("Capturing group with name {"+t+"} does not exist. No named capturing group was defined in Regex");i=n;var e=i;if(!xd(this.ob_1,e,t))throw k.o("Capturing group with name {"+t+"} does not exist");var r=e[t],o;return r==null?o=null:o=new xi(r!=null&&typeof r=="string"?r:S()),o}},He=class{constructor(t,n,i,e){this.sb_1=t,this.tb_1=n,this.ub_1=i,this.vb_1=e,this.pb_1=t;var r=this;r.qb_1=Ke.wb(n,this),this.rb_1=null}ab(){return this.pb_1}b2(){var t=this.tb_1[0];return ia(t)}kb(){return this.qb_1}f1(){return z1(this.ub_1,this.vb_1,this.sb_1.g1()?kd(this,this.sb_1.eb()):this.sb_1.fb()+1|0,this.ub_1)}},Ge=class{constructor(t){this.xb_1=t}yb(t,n){return this.xb_1(t,n)}compare(t,n){return this.yb(t,n)}q2(){return this.xb_1}equals(t){var n;if(t!=null&&g(t,Pa)){var i;t!=null&&g(t,qa)?i=T(this.q2(),t.q2()):i=!1,n=i}else n=!1;return n}hashCode(){return K(this.q2())}},Ye=class{constructor(){this.p3_1=2147483639}d5(t,n){if(t<0||t>=n)throw Gt.l9("index: "+t+", size: "+n)}g4(t,n){if(t<0||t>n)throw Gt.l9("index: "+t+", size: "+n)}q3(t,n,i){if(t<0||n>i)throw Gt.l9("fromIndex: "+t+", toIndex: "+n+", size: "+i);if(t>n)throw k.o("fromIndex: "+t+" > toIndex: "+n)}ea(t,n,i){if(t<0||n>i)throw Gt.l9("startIndex: "+t+", endIndex: "+n+", size: "+i);if(t>n)throw k.o("startIndex: "+t+" > endIndex: "+n)}p7(t,n){var i=t+(t>>1)|0;return(i-n|0)<0&&(i=n),(i-2147483639|0)>0&&(i=n>2147483639?2147483647:2147483639),i}l4(t){for(var n=1,i=t.d1();i.e1();){var e=i.f1(),r=Y(31,n),o=e==null?null:K(e);n=r+(o==null?0:o)|0}return n}k4(t,n){if(t.j1()!==n.j1())return!1;for(var i=n.d1(),e=t.d1();e.e1();){var r=e.f1(),o=i.f1();if(!T(r,o))return!1}return!0}},We=class{constructor(t){this.zb_1=t}e1(){return this.zb_1.e1()}f1(){return this.zb_1.f1().a2()}},Xe=class{},Qe=class extends Ga{static cc(t){return this.s3(t)}equals(t){return t===this?!0:t!=null&&g(t,$t)?Si.a5(this,t):!1}hashCode(){return Si.b5(this)}},Ze=class extends Qe{static bc(t,n){return n===l&&(n={}),n.ac_1=t,this.cc(n)}h6(t){return this.ac_1.c2(t)}y1(t){return t==null||t!=null?this.h6(t==null||t!=null?t:S()):!1}d1(){var t=this.ac_1.f2().d1();return new We(t)}j1(){return this.ac_1.j1()}},Ve=class{b5(t){for(var n=0,i=t.d1();i.e1();){var e=i.f1(),r=n,o=e==null?null:K(e);n=r+(o==null?0:o)|0}return n}a5(t,n){return t.j1()!==n.j1()?!1:t.z1(n)}},Je=class{e1(){return!1}f1(){throw rt.y3()}},$e=class{constructor(){tl=this,this.dc_1=new b(-1478467534,-1720727600)}equals(t){var n;return t!=null&&g(t,Yt)?n=t.g1():n=!1,n}hashCode(){return 1}toString(){return"[]"}j1(){return 0}g1(){return!0}ec(t){return!1}y1(t){return!1;var n}h1(t){throw Gt.l9("Empty list doesn't contain element at index "+t+".")}d1(){return yi}k1(t){if(t!==0)throw Gt.l9("Index: "+t);return yi}},tr=class{},ar=class{constructor(){al=this,this.gc_1=new b(-888910638,1920087921)}equals(t){var n;return t!=null&&g(t,At)?n=t.g1():n=!1,n}hashCode(){return 0}toString(){return"{}"}j1(){return 0}g1(){return!0}hc(t){return!1}c2(t){return t==null||t!=null?this.hc(t==null||t!=null?t:S()):!1}ic(t){return null}d2(t){return t==null||t!=null?this.ic(t==null||t!=null?t:S()):null}f2(){return il()}e2(){return il()}},nr=class{f1(){return this.nc()}},ir=class{constructor(t){this.pc_1=t,this.oc_1=t.qc_1.d1()}f1(){return this.pc_1.rc_1(this.oc_1.f1())}e1(){return this.oc_1.e1()}},er=class{constructor(t,n){this.qc_1=t,this.rc_1=n}d1(){return new ir(this)}},rr=class{constructor(t){this.vc_1=t,this.sc_1=t.wc_1.d1(),this.tc_1=-1,this.uc_1=null}f1(){if(this.tc_1===-1&&gc(this),this.tc_1===0)throw rt.y3();var t=this.uc_1;return this.uc_1=null,this.tc_1=-1,t==null||t!=null?t:S()}e1(){return this.tc_1===-1&&gc(this),this.tc_1===1}},or=class{constructor(t,n,i){n=n===l?!0:n,this.wc_1=t,this.xc_1=n,this.yc_1=i}d1(){return new rr(this)}},Rn=class{},sr=class{constructor(t){this.zc_1=t.cd_1,this.ad_1=t.bd_1.d1()}f1(){if(this.zc_1===0)throw rt.y3();return this.zc_1=this.zc_1-1|0,this.ad_1.f1()}e1(){return this.zc_1>0&&this.ad_1.e1()}},lr=class a{constructor(t,n){if(this.bd_1=t,this.cd_1=n,!(this.cd_1>=0)){var i="count must be non-negative, but was "+this.cd_1+".";throw k.o(w(i))}}v1(t){return t>=this.cd_1?this:new a(this.bd_1,t)}d1(){return new sr(this)}},cr=class{constructor(t){this.fd_1=t,this.dd_1=null,this.ed_1=-2}f1(){if(this.ed_1<0&&bc(this),this.ed_1===0)throw rt.y3();var t=this.dd_1,n=t!=null?t:S();return this.ed_1=-1,n}e1(){return this.ed_1<0&&bc(this),this.ed_1===1}},ur=class{constructor(t,n){this.gd_1=t,this.hd_1=n}d1(){return new cr(this)}},_r=class{d1(){return yi}v1(t){return kl}},fr=class{constructor(){nl=this,this.id_1=new b(1993859828,793161749)}equals(t){var n;return t!=null&&g(t,$t)?n=t.g1():n=!1,n}hashCode(){return 0}toString(){return"[]"}j1(){return 0}g1(){return!0}ec(t){return!1}y1(t){return!1;var n}jd(t){return t.g1()}z1(t){return this.jd(t)}d1(){return yi}},vr=class{constructor(){el=this,this.q1_1=new Tn(1,0)}},Ai=class a{constructor(t,n,i){if(i===0)throw k.o("Step must be non-zero.");if(i===-2147483648)throw k.o("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");this.r1_1=t,this.s1_1=Vd(t,n,i),this.t1_1=i}d1(){return new dr(this.r1_1,this.s1_1,this.t1_1)}g1(){return this.t1_1>0?this.r1_1>this.s1_1:this.r1_1<this.s1_1}equals(t){var n;return t instanceof a?n=this.g1()&&t.g1()||this.r1_1===t.r1_1&&this.s1_1===t.s1_1&&this.t1_1===t.t1_1:n=!1,n}hashCode(){return this.g1()?-1:Y(31,Y(31,this.r1_1)+this.s1_1|0)+this.t1_1|0}toString(){return this.t1_1>0?""+this.r1_1+".."+this.s1_1+" step "+this.t1_1:""+this.r1_1+" downTo "+this.s1_1+" step "+(-this.t1_1|0)}},Tn=class a extends Ai{constructor(t,n){S1(),super(t,n,1)}eb(){return this.r1_1}fb(){return this.s1_1}g1(){return this.r1_1>this.s1_1}equals(t){var n;return t instanceof a?n=this.g1()&&t.g1()||this.r1_1===t.r1_1&&this.s1_1===t.s1_1:n=!1,n}hashCode(){return this.g1()?-1:Y(31,this.r1_1)+this.s1_1|0}toString(){return""+this.r1_1+".."+this.s1_1}},dr=class extends nr{constructor(t,n,i){super(),this.kd_1=i,this.ld_1=n,this.md_1=this.kd_1>0?t<=n:t>=n,this.nd_1=this.md_1?t:this.ld_1}e1(){return this.md_1}nc(){var t=this.nd_1;if(t===this.ld_1){if(!this.md_1)throw rt.y3();this.md_1=!1}else this.nd_1=this.nd_1+this.kd_1|0;return t}},pr=class{u1(t,n,i){return new Ai(t,n,i)}},hr=class{constructor(){this.pd_1=0,this.qd_1=1,this.rd_1=2}},mr=class{constructor(t){this.sd_1=t,this.td_1=0,this.ud_1=0,this.vd_1=0,this.wd_1=0}e1(){if(this.td_1!==0)return this.td_1===1;if(this.wd_1<0)return this.td_1=2,!1;var t=-1,n=P(this.sd_1),i=this.ud_1,e=P(this.sd_1);if(i<e)t:do{var r=i;i=i+1|0;var o=Pt(this.sd_1,r);if(o===10||o===13){t=o===13&&(r+1|0)<P(this.sd_1)&&Pt(this.sd_1,r+1|0)===10?2:1,n=r;break t}}while(i<e);return this.td_1=1,this.wd_1=t,this.vd_1=n,!0}f1(){if(!this.e1())throw rt.y3();this.td_1=0;var t=this.vd_1,n=this.ud_1;this.ud_1=this.vd_1+this.wd_1|0;var i=this.sd_1;return w(Oa(i,n,t))}},gr=class{constructor(t){this.ce_1=t,this.xd_1=-1,this.yd_1=Ff(t.ee_1,0,P(t.de_1)),this.zd_1=this.yd_1,this.ae_1=null,this.be_1=0}f1(){if(this.xd_1===-1&&Nc(this),this.xd_1===0)throw rt.y3();var t=this.ae_1,n=t instanceof Tn?t:S();return this.ae_1=null,this.xd_1=-1,n}e1(){return this.xd_1===-1&&Nc(this),this.xd_1===1}},br=class{constructor(t,n,i,e){this.de_1=t,this.ee_1=n,this.fe_1=i,this.ge_1=e}d1(){return new gr(this)}},wr=class{constructor(t){this.he_1=t}d1(){return new mr(this.he_1)}},Nr=class{constructor(t){this.ie_1=t,this.je_1=we}b2(){this.je_1===we&&(this.je_1=ia(this.ie_1)(),this.ie_1=null);var t=this.je_1;return t==null||t!=null?t:S()}ke(){return this.je_1!==we}toString(){return this.ke()?na(this.b2()):"Lazy value not initialized yet."}},zr=class{},Er=class a{constructor(t,n){this.jc_1=t,this.kc_1=n}toString(){return"("+na(this.jc_1)+", "+na(this.kc_1)+")"}lc(){return this.jc_1}mc(){return this.kc_1}hashCode(){var t=this.jc_1==null?0:K(this.jc_1);return t=Y(t,31)+(this.kc_1==null?0:K(this.kc_1))|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!T(this.jc_1,t.jc_1)||!T(this.kc_1,t.kc_1))}};function Nf(a){throw Ne.g(a)}function Ec(a,t){if(!(t>=0)){var n="Requested element count "+t+" is less than zero.";throw k.o(w(n))}if(t===0)return dt();if(t>=a.length)return xf(a);if(t===1)return fa(a[0]);var i=0,e=E.s(t),r=0,o=a.length;t:for(;r<o;){var s=a[r];if(r=r+1|0,e.t(s),i=i+1|0,i===t)break t}return e}function zf(a){switch(a.length){case 0:return Fa();case 1:return Un(a[0]);default:return kc(a,Xt.v(a.length))}}function Ef(a,t){return kf(a,t)>=0}function xc(a){var t;switch(a.length){case 0:throw rt.z("Array is empty.");case 1:t=a[0];break;default:throw k.o("Array has more than one element.")}return t}function xf(a){switch(a.length){case 0:return dt();case 1:return fa(a[0]);default:return Af(a)}}function kc(a,t){for(var n=0,i=a.length;n<i;){var e=a[n];n=n+1|0,t.t(e)}return t}function kf(a,t){var n=0,i=a.length-1|0;if(n<=i)do{var e=n;if(n=n+1|0,t===a[e])return e}while(n<=i);return-1}function Af(a){for(var t=E.s(a.length),n=0,i=a.length;n<i;){var e=a[n];n=n+1|0,t.t(e)}return t}function If(a,t){if(t==null){var n=0,i=a.length-1|0;if(n<=i)do{var e=n;if(n=n+1|0,a[e]==null)return e}while(n<=i)}else{var r=0,o=a.length-1|0;if(r<=o)do{var s=r;if(r=r+1|0,T(t,a[s]))return s}while(r<=o)}return-1}function Cf(a){return a.length-1|0}function Bf(a,t,n,i,e,r,o){return t=t===l?", ":t,n=n===l?"":n,i=i===l?"":i,e=e===l?-1:e,r=r===l?"...":r,o=o===l?null:o,Sf(a,Qt.b1(),t,n,i,e,r,o).toString()}function Sf(a,t,n,i,e,r,o,s){n=n===l?", ":n,i=i===l?"":i,e=e===l?"":e,r=r===l?-1:r,o=o===l?"...":o,s=s===l?null:s,t.c1(i);var c=0,u=0,_=a.length;t:for(;u<_;){var f=a[u];if(u=u+1|0,c=c+1|0,c>1&&t.c1(n),r<0||c<=r)y1(t,f,s);else break t}return r>=0&&c>r&&t.c1(o),t.c1(e),t}function ea(a,t,n,i,e,r,o){return t=t===l?", ":t,n=n===l?"":n,i=i===l?"":i,e=e===l?-1:e,r=r===l?"...":r,o=o===l?null:o,yf(a,Qt.b1(),t,n,i,e,r,o).toString()}function yf(a,t,n,i,e,r,o,s){n=n===l?", ":n,i=i===l?"":i,e=e===l?"":e,r=r===l?-1:r,o=o===l?"...":o,s=s===l?null:s,t.c1(i);var c=0,u=a.d1();t:for(;u.e1();){var _=u.f1();if(c=c+1|0,c>1&&t.c1(n),r<0||c<=r)y1(t,_,s);else break t}return r>=0&&c>r&&t.c1(o),t.c1(e),t}function qi(a){if(a.g1())throw rt.z("List is empty.");return a.h1(0)}function rl(a,t){if(!(t>=0)){var n="Requested element count "+t+" is less than zero.";throw k.o(w(n))}if(t===0)return yr(a);var i;if(g(a,N)){var e=a.j1()-t|0;if(e<=0)return dt();if(e===1)return fa(Rf(a));if(i=E.s(e),g(a,Yt)){if(g(a,qn)){var r=t,o=a.j1();if(r<o)do{var s=r;r=r+1|0,i.t(a.h1(s))}while(r<o)}else for(var c=a.k1(t);c.e1();){var u=c.f1();i.t(u)}return i}}else i=E.i1();for(var _=0,f=a.d1();f.e1();){var v=f.f1();_>=t?i.t(v):_=_+1|0}return zl(i)}function Pi(a,t){if(g(t,N)){var n=E.s(a.j1()+t.j1()|0);return n.m1(a),n.m1(t),n}else{var i=E.l1(a);return xl(i,t),i}}function bn(a,t){if(!(t>=0)){var n="Requested element count "+t+" is less than zero.";throw k.o(w(n))}if(t===0)return dt();if(g(a,N)){if(t>=a.j1())return yr(a);if(t===1)return fa(Tf(a))}var i=0,e=E.s(t),r=a.d1();t:for(;r.e1();){var o=r.f1();if(e.t(o),i=i+1|0,i===t)break t}return zl(e)}function Ri(a){if(g(a,N)){var t;switch(a.j1()){case 0:t=Fa();break;case 1:var n;g(a,Yt)?n=a.h1(0):n=a.d1().f1(),t=Un(n);break;default:t=xr(a,Xt.v(a.j1()));break}return t}return Qd(xr(a,Xt.n1()))}function Sr(a){return a.g1()?null:a.h1(0)}function Ac(a){return a.j1()===1?a.h1(0):null}function Ic(a){return yr(Of(a))}function qf(a){if(a.g1())throw rt.z("List is empty.");return a.h1(k1(a))}function Pf(a){return new ze(a)}function yr(a){if(g(a,N)){var t;switch(a.j1()){case 0:t=dt();break;case 1:var n;g(a,Yt)?n=a.h1(0):n=a.d1().f1(),t=fa(n);break;default:t=Bc(a);break}return t}return zl(Cc(a))}function Cc(a){return g(a,N)?Bc(a):xr(a,E.i1())}function Rf(a){if(g(a,Yt))return qf(a);var t=a.d1();if(!t.e1())throw rt.z("Collection is empty.");for(var n=t.f1();t.e1();)n=t.f1();return n}function Tf(a){if(g(a,Yt))return qi(a);var t=a.d1();if(!t.e1())throw rt.z("Collection is empty.");return t.f1()}function xr(a,t){for(var n=a.d1();n.e1();){var i=n.f1();t.t(i)}return t}function Of(a){var t;return g(a,N)?t=Xt.o1(a):t=xr(a,Xt.n1()),t}function ol(a,t){if(g(a,N)){if(a.j1()<=1)return yr(a);var n=dl(a),i=Cv(n)?n:S();return yv(i,t),i1(i)}var e=Cc(a);return Uv(e,t),e}function Bc(a){return E.l1(a)}function sl(a,t){return t<=-2147483648?S1().q1_1:tn(a,t-1|0)}function Ya(a,t){return a<t?t:a}function Sc(a,t){return Jd(t>0,t),Il.u1(a.r1_1,a.s1_1,a.t1_1>0?t:-t|0)}function Lf(a,t){return Il.u1(a,t,-1)}function $a(a,t){return a>t?t:a}function Ff(a,t,n){if(t>n)throw k.o("Cannot coerce value to an empty range: maximum "+n+" is less than minimum "+t+".");return a<t?t:a>n?n:a}function ll(a){var t=a.d1();if(!t.e1())return dt();var n=t.f1();if(!t.e1())return fa(n);var i=E.i1();for(i.t(n);t.e1();)i.t(t.f1());return i}function yc(a,t){return new or(a,!0,t)}function qr(a,t){return new er(a,t)}function qc(a){var t=a.d1();if(!t.e1())return null;for(var n=t.f1();t.e1();)n=t.f1();return n}function Mf(a){return new Ee(a)}function jf(a,t){if(!(t>=0)){var n="Requested element count "+t+" is less than zero.";throw k.o(w(n))}var i;return t===0?i=Xd():g(a,Rn)?i=a.v1(t):i=new lr(a,t),i}function Pc(a,t){var n=Xt.v(a.j1()+1|0);return n.m1(a),n.t(t),n}function Rc(a,t){if(!(t>=0)){var n="Requested character count "+t+" is less than zero.";throw k.o(w(n))}var i=a.length;return rn(a,i-$a(t,i)|0)}function Tc(a,t){if(!(t>=0)){var n="Requested character count "+t+" is less than zero.";throw k.o(w(n))}return Zt(a,0,$a(t,a.length))}function Mt(a,t){return a-t|0}function dn(a,t){return a-t|0}function _a(a){return a}function aa(a){return String.fromCharCode(a)}var Uf;function na(a){var t=a==null?null:w(a);return t==null?"null":t}var Hs;function Df(){return Hs===l&&new Ae,Hs}function Kf(a){var t;return a<0?t=-a:t=a,t}function Oc(a){for(var t=1,n=[],i=0,e=a.length;i<e;){var r=a[i];i=i+1|0;var o=t,s=r.prototype.$imask$,c=s==null?r.$imask$:s;c!=null&&(n.push(c),o=c.length);var u=r.$metadata$.iid,_;u==null?_=null:_=Hf(u);var f=_;f!=null&&(n.push(f),o=Math.max(o,f.length)),o>t&&(t=o)}return Gf(t,n)}function Hf(a){var t=a>>5,n=new Int32Array(t+1|0),i=a&31,e=1<<i;return n[t]=n[t]|e,n}function Gf(a,t){for(var n=0,i=new Int32Array(a);n<a;){for(var e=n,r=0,o=0,s=t.length;o<s;){var c=t[o];o=o+1|0,e<c.length&&(r=r|c[e])}i[e]=r,n=n+1|0}return i}function Yf(a,t){var n=t>>5;if(n>a.length)return!1;var i=t&31,e=1<<i;return(a[n]&e)!==0}function It(a){var t="CharArray",n=new Uint16Array(a);return n.$type$=t,n}function Ts(){return Mn(),Lc}var Lc;function Fc(){return Mn(),Mc}var Mc,Wf;function Gs(){return Mn(),jc}var jc;function Uc(){return Mn(),Dc}var Dc;function Xf(){return Mn(),Kc}var Kc;function cl(a){return Mn(),(a|0)===a?gv(a):(Fc()[0]=a,Y(Gs()[Xf()],31)+Gs()[Uc()]|0)}var j0;function Mn(){j0||(j0=!0,Lc=new ArrayBuffer(8),Mc=new Float64Array(Ts()),Wf=new Float32Array(Ts()),jc=new Int32Array(Ts()),Fc()[0]=-1,Dc=Gs()[0]!==0?1:0,Kc=1-Uc()|0)}function Ka(){return U(),Hc}var Hc;function he(){return U(),Gc}var Gc;function U0(){return U(),Yc}var Yc;function Qf(){return U(),Wc}var Wc;function Ba(){return U(),Xc}var Xc;function D0(){return U(),Qc}var Qc;function Pr(a,t){if(U(),W(a,t))return 0;var n=la(a),i=la(t);return n&&!i?-1:!n&&i?1:la(Ii(a,t))?-1:1}function kr(a,t){U();var n=a.o2_1>>>16|0,i=a.o2_1&65535,e=a.n2_1>>>16|0,r=a.n2_1&65535,o=t.o2_1>>>16|0,s=t.o2_1&65535,c=t.n2_1>>>16|0,u=t.n2_1&65535,_=0,f=0,v=0,p=0;return p=p+(r+u|0)|0,v=v+(p>>>16|0)|0,p=p&65535,v=v+(e+c|0)|0,f=f+(v>>>16|0)|0,v=v&65535,f=f+(i+s|0)|0,_=_+(f>>>16|0)|0,f=f&65535,_=_+(n+o|0)|0,_=_&65535,new b(v<<16|p,_<<16|f)}function Ii(a,t){return U(),kr(a,jt(t))}function Sa(a,t){if(U(),pn(a))return Ka();if(pn(t))return Ka();if(W(a,Ba()))return K0(t)?Ba():Ka();if(W(t,Ba()))return K0(a)?Ba():Ka();if(la(a)){var n;return la(t)?n=Sa(jt(a),jt(t)):n=jt(Sa(jt(a),t)),n}else if(la(t))return jt(Sa(a,jt(t)));if(H0(a,D0())&&H0(t,D0()))return Ci(On(a)*On(t));var i=a.o2_1>>>16|0,e=a.o2_1&65535,r=a.n2_1>>>16|0,o=a.n2_1&65535,s=t.o2_1>>>16|0,c=t.o2_1&65535,u=t.n2_1>>>16|0,_=t.n2_1&65535,f=0,v=0,p=0,h=0;return h=h+Y(o,_)|0,p=p+(h>>>16|0)|0,h=h&65535,p=p+Y(r,_)|0,v=v+(p>>>16|0)|0,p=p&65535,p=p+Y(o,u)|0,v=v+(p>>>16|0)|0,p=p&65535,v=v+Y(e,_)|0,f=f+(v>>>16|0)|0,v=v&65535,v=v+Y(r,u)|0,f=f+(v>>>16|0)|0,v=v&65535,v=v+Y(o,c)|0,f=f+(v>>>16|0)|0,v=v&65535,f=f+(((Y(i,_)+Y(e,u)|0)+Y(r,c)|0)+Y(o,s)|0)|0,f=f&65535,new b(p<<16|h,f<<16|v)}function xt(a,t){if(U(),pn(t))throw gn.s2("division by zero");if(pn(a))return Ka();if(W(a,Ba())){if(W(t,he())||W(t,U0()))return Ba();if(W(t,Ba()))return he();var n=Vf(a,1),i=Zf(xt(n,t),1);if(W(i,Ka()))return la(t)?he():U0();var e=Ii(a,Sa(t,i));return kr(i,xt(e,t))}else if(W(t,Ba()))return Ka();if(la(a)){var r;return la(t)?r=xt(jt(a),jt(t)):r=jt(xt(jt(a),t)),r}else if(la(t))return jt(xt(a,jt(t)));for(var o=Ka(),s=a;av(s,t);){for(var c=On(s)/On(t),u=Math.max(1,Math.floor(c)),_=Math.ceil(Math.log(u)/Math.LN2),f=_<=48?1:Math.pow(2,_-48),v=Ci(u),p=Sa(v,t);la(p)||tv(p,s);)u=u-f,v=Ci(u),p=Sa(v,t);pn(v)&&(v=he()),o=kr(o,v),s=Ii(s,p)}return o}function Zf(a,t){U();var n=t&63;return n===0?a:n<32?new b(a.n2_1<<n,a.o2_1<<n|(a.n2_1>>>(32-n|0)|0)):new b(0,a.n2_1<<(n-32|0))}function Vf(a,t){U();var n=t&63;return n===0?a:n<32?new b(a.n2_1>>>n|0|a.o2_1<<(32-n|0),a.o2_1>>n):new b(a.o2_1>>(n-32|0),a.o2_1>=0?0:-1)}function Zc(a,t){U();var n=t&63;if(n===0)return a;if(n<32)return new b(a.n2_1>>>n|0|a.o2_1<<(32-n|0),a.o2_1>>>n|0);var i;return n===32?i=new b(a.o2_1,0):i=new b(a.o2_1>>>(n-32|0)|0,0),i}function Jf(a){return U(),new b(~a.n2_1,~a.o2_1)}function Vc(a){return U(),Jt(a.n2_1)}function Ys(a){return U(),a.n2_1}function On(a){return U(),a.o2_1*4294967296+nv(a)}function Ws(a,t){if(U(),pn(a))return"0";if(la(a))if(W(a,Ba())){var n=kt(t),i=xt(a,n),e=Ys(Ii(Sa(i,n),a)),r=Ws(i,t);return r+e.toString(t)}else return"-"+Ws(jt(a),t);for(var o=t===2?31:t<=10?9:t<=21?7:t<=35?6:5,s=Ci(Math.pow(t,o)),c=a,u="";;){var _=xt(c,s),f=Ys(Ii(c,Sa(_,s))),v=f.toString(t);if(c=_,pn(c))return v+u;for(;v.length<o;)v="0"+v;u=v+u}}function W(a,t){return U(),a.o2_1===t.o2_1&&a.n2_1===t.n2_1}function $f(a){return U(),a.n2_1^a.o2_1}function kt(a){return U(),new b(a,a<0?-1:0)}function la(a){return U(),a.o2_1<0}function pn(a){return U(),a.o2_1===0&&a.n2_1===0}function K0(a){return U(),(a.n2_1&1)===1}function jt(a){return U(),kr(Jf(a),new b(1,0))}function H0(a,t){return U(),Pr(a,t)<0}function Ci(a){if(U(),s1(a))return Ka();if(a<=-9223372036854776e3)return Ba();if(a+1>=9223372036854776e3)return Qf();if(a<0)return jt(Ci(-a));var t=4294967296,n=a%t|0,i=a/t|0;return new b(n,i)}function tv(a,t){return U(),Pr(a,t)>0}function av(a,t){return U(),Pr(a,t)>=0}function nv(a){return U(),a.n2_1>=0?a.n2_1:4294967296+a.n2_1}var G0;function U(){G0||(G0=!0,Hc=kt(0),Gc=kt(1),Yc=kt(-1),Wc=new b(-1,2147483647),Xc=new b(0,-2147483648),Qc=kt(16777216))}function Pt(a,t){var n;return ul(a)?n=Q(a,t):n=a.b(t),n}function ul(a){return typeof a=="string"}function Q(a,t){return a.charCodeAt(t)}function P(a){var t;return ul(a)?t=a.length:t=a.a(),t}function Oa(a,t,n){var i;return ul(a)?i=Zt(a,t,n):i=a.c(t,n),i}function iv(a){return Bf(a,", ","[","]",l,l,ev)}function ev(a){return w(a)}function jn(a,t){var n;switch(typeof a){case"number":var i;typeof t=="number"?i=Y0(a,t):t instanceof b?i=Y0(a,On(t)):i=W0(a,t),n=i;break;case"string":case"boolean":case"bigint":n=W0(a,t);break;default:n=rv(a,t);break}return n}function Y0(a,t){var n;if(a<t)n=-1;else if(a>t)n=1;else if(a===t){var i;if(a!==0)i=0;else{var e=1/a,r;e===1/t?r=0:e<0?r=-1:r=1,i=r}n=i}else a!==a?n=t!==t?0:1:n=-1;return n}function W0(a,t){return a<t?-1:a>t?1:0}function rv(a,t){return a.d(t)}function ov(a){return Xs(a)}function Xs(a){if(!("kotlinHashCodeValue$"in a)){var t=Jc(),n=new Object;n.value=t,n.enumerable=!1,Object.defineProperty(a,"kotlinHashCodeValue$",n)}return a.kotlinHashCodeValue$}function Jc(){return Math.random()*4294967296|0}function sv(a,t,n,i,e){return Object.defineProperty(a,t,{configurable:!0,get:n,set:i,enumerable:e})}function w(a){var t;return a==null?t="null":Av(a)?t="[...]":typeof a.toString!="function"?t=lv(a):t=a.toString(),t}function lv(a){return Object.prototype.toString.call(a)}function K(a){if(a==null)return 0;var t=typeof a,n;switch(t){case"object":n=typeof a.hashCode=="function"?a.hashCode():Xs(a);break;case"function":n=Xs(a);break;case"number":n=cl(a);break;case"boolean":n=V(a);break;case"string":n=D(String(a));break;case"bigint":n=cv(a);break;case"symbol":n=uv(a);break;default:n=function(){throw new Error("Unexpected typeof `"+t+"`")}();break}return n}function V(a){return a?1231:1237}function D(a){var t=0,n=a.length,i=0,e=n-1|0;if(i<=e)do{var r=i;i=i+1|0;var o=a.charCodeAt(r);t=Y(t,31)+o|0}while(r!==e);return t}function cv(a){var t=BigInt(32),n=BigInt(4294967295),i=Kf(a),e=0,r;a<0?r=-1:r=1;var o=r;t:for(;;){if(i==0)break t;var s=i&n,c=Number(s);e=Y(31,e)+c|0,i=i>>t}return Y(e,o)}function uv(a){var t=_v(a)?fv():vv(),n=t.get(a);if(n!==l)return n;var i=Jc();return t.set(a,i),i}function _v(a){return Symbol.keyFor(a)!=l}function fv(){return Os===l&&(Os=new Map),Os}function vv(){return Ls===l&&(Ls=new WeakMap),Ls}var Os,Ls;function T(a,t){if(a==null)return t==null;if(t==null)return!1;if(typeof a=="object"&&typeof a.equals=="function")return a.equals(t);if(a!==a)return t!==t;if(typeof a=="number"&&typeof t=="number"){var n;if(a===t){var i;if(a!==0)i=!0;else{var e=1/a;i=e===1/t}n=i}else n=!1;return n}return a===t}function Rt(a,t){Error.captureStackTrace!=null?Error.captureStackTrace(a,t):a.stack=new Error().stack}function dv(a){return a.prototype}function Ti(a,t){var n=Object.create(a.prototype);return $c(n,t),n}function $c(a,t){t!==l&&Object.assign(a,t)}function Ar(a,t,n,i){var e;if(i===l)e=a;else{var r=class extends a{};Object.assign(r.prototype,i),r.constructor=a,e=r}var o=e;return Reflect.construct(t,n,o)}function pv(a){return a===l}function Ir(a,t,n){if(a.name=Object.getPrototypeOf(a).constructor.name,t==null){var i;if(pv(t)){var e=n==null?null:n.toString();i=e==null?l:e}else i=l;a.message=i}}function ia(a){var t;return a==null?hv():t=a,t}function hv(){throw mi.a3()}function _l(){throw gi.e3()}function S(){throw bi.i3()}function t1(a,t,n,i,e,r){var o=l,s=a==="interface"?mv():l;return{kind:a,simpleName:t,associatedObjectKey:i,associatedObjects:e,suspendArity:r,$kClass$:o,defaultConstructor:n,iid:s}}function mv(){return oi===l&&(oi=0),oi=oi+1|0,oi}var oi;function d(a,t,n,i,e,r,o,s){var c="class";fl(c,a,t,n,i,e,r,o,s)}function fl(a,t,n,i,e,r,o,s,c){e!=null&&(t.prototype=Object.create(e.prototype),t.prototype.constructor=t);var u=t1(a,n,i,s,c,o);if(t.$metadata$=u,r!=null){var _=T(u.iid,l)?t.prototype:t;_.$imask$=Oc(r)}}function J(a,t,n,i,e,r,o,s){var c="object";fl(c,a,t,n,i,e,r,o,s)}function St(a,t,n,i,e,r,o,s){var c="interface";fl(c,a,t,n,i,e,r,o,s)}function $(a,t,n,i){J(a,"Companion",l,t,n,i,l,l)}function Jt(a){return a<<24>>24}function gv(a){var t;return a instanceof b?t=Ys(a):t=bv(a),t}function bv(a){var t;return a>2147483647?t=2147483647:a<-2147483648?t=-2147483648:t=a|0,t}function tn(a,t){return new Tn(a,t)}function wv(){return wn(),a1}var a1;function yn(){return wn(),t1("class",l,l,l,l,l)}function vl(a,t,n,i,e,r){return r=r===l?null:r,wn(),i.get=i,i.set=e,r!=null?Nv(i,r):i.callableName=a,zv(i,Ev(t,e),xv(i,n))}function Nv(a,t){wn(),sv(a,"callableName",kv(t),l,!0)}function zv(a,t,n){return wn(),a.$metadata$=t,a.constructor=a,a.$imask$=n,a}function Ev(a,t){return wn(),wv()[a][t==null?0:1]}function xv(a,t){wn();var n=a.$imask$,i;if(n==null){var e=[t];i=Oc(e)}else i=n;return i}function kv(a){return()=>{Nf(a)}}var X0;function wn(){if(!X0){X0=!0;var a=[yn(),yn()],t=[yn(),yn()];a1=[a,t,[yn(),yn()]]}}function Av(a){return n1(a)||Ks(a)}function n1(a){return Array.isArray(a)}function g(a,t){return Iv(a,t.$metadata$.iid)}function Iv(a,t){var n=a.$imask$,i;if(n==null)return!1;i=n;var e=i;return Yf(e,t)}function Cv(a){var t;return n1(a)?t=!a.$type$:t=!1,t}function Bv(a){var t;return typeof a=="number"?t=!0:t=a instanceof b,t}function Sv(a){var t=typeof a;return t==="string"||t==="boolean"||Bv(a)||g(a,hn)}function yt(a){return typeof a=="string"||g(a,si)}var l;function i1(a){return E.j3(a)}function yv(a,t){a.length>1&&_1(a,t)}function qv(a,t){if(!(t>=0)){var n="Invalid new array size: "+t+".";throw k.o(w(n))}return b1(a,new Int32Array(t))}function Pv(a,t){if(!(t>=0)){var n="Invalid new array size: "+t+".";throw k.o(w(n))}return b1(a,new Int8Array(t))}function Rv(a,t){if(!(t>=0)){var n="Invalid new array size: "+t+".";throw k.o(w(n))}return ld(a,t,null)}function Fs(a,t,n){for(var i=new Int32Array(n),e=0,r=0,o=0,s=0,c=a.length;s<c;){var u=Q(a,s);s=s+1|0;var _=t[_a(u)];if(r=r|(_&31)<<o,_<32){var f=e;e=f+1|0,i[f]=r,r=0,o=0}else o=o+5|0}return i}function e1(a){return r1(a)>=0}function r1(a){var t=_a(a),n=o1(Q0().k3_1,t),i=t-Q0().k3_1[n]|0;return i<10?i:-1}function o1(a,t){for(var n=0,i=a.length-1|0,e=-1,r=0;n<=i;)if(e=(n+i|0)/2|0,r=a[e],t>r)n=e+1|0;else{if(t===r)return e;i=e-1|0}return e-(t<r?1:0)|0}var Qs;function Q0(){return Qs===l&&new Ie,Qs}function Tv(a){return Ov(a)!==0}function Ov(a){var t=_a(a),n=o1(me().l3_1,t),i=me().l3_1[n],e=(i+me().m3_1[n]|0)-1|0,r=me().n3_1[n];if(t>e)return 0;var o=r&3;if(o===0){var s=2,c=i,u=0;if(u<=1)do{var _=u;if(u=u+1|0,c=c+(r>>s&127)|0,c>t)return 3;if(s=s+7|0,c=c+(r>>s&127)|0,c>t)return 0;s=s+7|0}while(u<=1);return 3}if(r<=7)return o;var f=t-i|0,v=r<=31?f%2|0:f;return r>>Y(2,v)&3}var Zs;function me(){return Zs===l&&new Ce,Zs}function Lv(a){var t=_a(a);return(9<=t?t<=13:!1)||(28<=t?t<=32:!1)||t===160||t>4096&&(t===5760||(8192<=t?t<=8202:!1)||t===8232||t===8233||t===8239||t===8287||t===12288)}function s1(a){return a!==a}function za(a,t){return a<<(32-t|0)|(a>>>t|0)}function Fv(a){var t;return a===0?t=0:t=1<<(31-zc(a)|0),t}var mt;function l1(a){return Td(a)}function Un(a){return Zd([a])}function fa(a){var t=[a];return E.j3(t)}function Mv(a){return Hd([a])}function jv(a){return a<0&&Fd(),a}function Uv(a,t){Dv(a,t)}function dl(a){var t;return a.toArray!==void 0?t=a.toArray():t=l1(a),t}function Dv(a,t){if(a.j1()<=1)return mt;var n=dl(a);_1(n,t);var i=0,e=n.length;if(i<e)do{var r=i;i=i+1|0,a.o3(r,n[r])}while(i<e)}function c1(a,t,n,i,e){La.q3(i,e,a.length);var r=e-i|0;if(La.q3(n,n+r|0,t.length),Ks(t)&&Ks(a)){var o=a.subarray(i,e);t.set(o,n)}else if(a!==t||n<=i){var s=0;if(s<r)do{var c=s;s=s+1|0,t[n+c|0]=a[i+c|0]}while(s<r)}else{var u=r-1|0;if(0<=u)do{var _=u;u=u+-1|0,t[n+_|0]=a[i+_|0]}while(0<=u)}}function Kv(a){return t=>a.y1(t)}function u1(a){if(!(a>=0)){var t="capacity must be non-negative.";throw k.o(w(t))}return Array(a)}function Cr(a,t,n){a.fill(null,t,n)}function Z0(a,t){return Rv(a,t)}function V0(a,t){a[t]=null}var Vs;function ge(){return Vs===l&&new ye,Vs}function Hv(a,t){var n=a.j1();return a.q_1.length=a.j1()+t|0,n}function Ms(a,t){return La.d5(t,a.j1()),t}function Gv(a,t){return La.g4(t,a.j1()),t}var be;function _1(a,t){if(Yv()){var n=Xv(t);a.sort(n)}else Wv(a,0,Cf(a),t)}function Yv(){var a=be;if(a!=null)return a;be=!1;var t=[],n=0;if(n<600)do{var i=n;n=n+1|0,t.push(i)}while(n<600);var e=Qv;t.sort(e);var r=1,o=t.length;if(r<o)do{var s=r;r=r+1|0;var c=t[s-1|0],u=t[s];if((c&3)===(u&3)&&c>=u)return!1}while(r<o);return be=!0,!0}function Wv(a,t,n,i){var e=a.length,r=Array(e),o=Js(a,r,t,n,i);if(o!==a){var s=t;if(s<=n)do{var c=s;s=s+1|0,a[c]=o[c]}while(c!==n)}}function Js(a,t,n,i,e){if(n===i)return a;var r=(n+i|0)/2|0,o=Js(a,t,n,r,e),s=Js(a,t,r+1|0,i,e),c=o===t?a:t,u=n,_=r+1|0,f=n;if(f<=i)do{var v=f;if(f=f+1|0,u<=r&&_<=i){var p=o[u],h=s[_];e.compare(p,h)<=0?(c[v]=p,u=u+1|0):(c[v]=h,_=_+1|0)}else u<=r?(c[v]=o[u],u=u+1|0):(c[v]=s[_],_=_+1|0)}while(v!==i);return c}function Xv(a){return(t,n)=>a.compare(t,n)}function Qv(a,t){return(a&3)-(t&3)|0}function Zv(a){a.o5_1=null}function f1(a,t){return Fv(Y(Ya(t,1),3))}function v1(a,t){return zc(t)+1|0}function J0(a){if(a.j7_1.y5_1!==a.l7_1)throw Pn.i7("The backing map has been modified after this entry was obtained.")}function Ln(a){return a.r5_1.length}function ya(a){return a.u5_1.length}function Rr(a){a.y5_1=a.y5_1+1|0}function d1(a,t){Vv(a,t)?h1(a,!0):Jv(a,a.w5_1+t|0)}function Vv(a,t){var n=Ln(a)-a.w5_1|0,i=a.w5_1-a.j1()|0;return n<t&&(i+n|0)>=t&&i>=(Ln(a)/4|0)}function Jv(a,t){if(t<0)throw Dt.o7("too many elements");if(t>Ln(a)){var n=La.p7(Ln(a),t);a.r5_1=Z0(a.r5_1,n);var i=a,e=a.s5_1;i.s5_1=e==null?null:Z0(e,n),a.t5_1=qv(a.t5_1,n);var r=f1(Bi,n);r>ya(a)&&m1(a,r)}}function p1(a){var t=a.s5_1;if(t!=null)return t;var n=u1(Ln(a));return a.s5_1=n,n}function Tr(a,t){return t==null?0:Y(K(t),-1640531527)>>>a.x5_1|0}function h1(a,t){for(var n=0,i=0,e=a.s5_1;n<a.w5_1;){var r=a.t5_1[n];r>=0&&(a.r5_1[i]=a.r5_1[n],e!=null&&(e[i]=e[n]),t&&(a.t5_1[i]=r,a.u5_1[r]=i+1|0),i=i+1|0),n=n+1|0}Cr(a.r5_1,i,a.w5_1),e==null||Cr(e,i,a.w5_1),a.w5_1=i}function m1(a,t){Rr(a),a.w5_1>a.z5_1&&h1(a,!1),a.u5_1=new Int32Array(t),a.x5_1=v1(Bi,t);for(var n=0;n<a.w5_1;){var i=n;if(n=i+1|0,!$v(a,i))throw Ta.w2("This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?")}}function $v(a,t){for(var n=Tr(a,a.r5_1[t]),i=a.v5_1;;){var e=a.u5_1[n];if(e===0)return a.u5_1[n]=t+1|0,a.t5_1[t]=n,!0;if(i=i-1|0,i<0)return!1;var r=n;n=r-1|0,r===0&&(n=ya(a)-1|0)}}function js(a,t){for(var n=Tr(a,t),i=a.v5_1;;){var e=a.u5_1[n];if(e===0)return-1;if(e>0&&T(a.r5_1[e-1|0],t))return e-1|0;if(i=i-1|0,i<0)return-1;var r=n;n=r-1|0,r===0&&(n=ya(a)-1|0)}}function g1(a,t){a.n6();t:for(;;)for(var n=Tr(a,t),i=$a(Y(a.v5_1,2),ya(a)/2|0),e=0;;){var r=a.u5_1[n];if(r<=0){if(a.w5_1>=Ln(a)){d1(a,1);continue t}var o=a.w5_1;a.w5_1=o+1|0;var s=o;return a.r5_1[s]=t,a.t5_1[s]=n,a.u5_1[n]=s+1|0,a.z5_1=a.z5_1+1|0,Rr(a),e>a.v5_1&&(a.v5_1=e),s}if(T(a.r5_1[r-1|0],t))return-r|0;if(e=e+1|0,e>i){m1(a,Y(ya(a),2));continue t}var c=n;n=c-1|0,c===0&&(n=ya(a)-1|0)}}function td(a,t){V0(a.r5_1,t);var n=a.s5_1;n==null||V0(n,t),ad(a,a.t5_1[t]),a.t5_1[t]=-1,a.z5_1=a.z5_1-1|0,Rr(a)}function ad(a,t){for(var n=t,i=t,e=0,r=$a(Y(a.v5_1,2),ya(a)/2|0);;){var o=n;if(n=o-1|0,o===0&&(n=ya(a)-1|0),e=e+1|0,e>a.v5_1)return a.u5_1[i]=0,mt;var s=a.u5_1[n];if(s===0)return a.u5_1[i]=0,mt;if(s<0)a.u5_1[i]=-1,i=n,e=0;else{var c=Tr(a,a.r5_1[s-1|0]);((c-n|0)&(ya(a)-1|0))>=e&&(a.u5_1[i]=s,a.t5_1[s-1|0]=i,i=n,e=0)}if(r=r-1|0,r<0)return a.u5_1[i]=-1,mt}}function nd(a,t){return a.z5_1===t.j1()&&a.u6(t.f2())}function id(a,t){var n=g1(a,t.a2()),i=p1(a);if(n>=0)return i[n]=t.b2(),!0;var e=i[(-n|0)-1|0];return T(t.b2(),e)?!1:(i[(-n|0)-1|0]=t.b2(),!0)}function ed(a,t){if(t.g1())return!1;d1(a,t.j1());for(var n=t.d1(),i=!1;n.e1();)id(a,n.f1())&&(i=!0);return i}var Bi;function $0(a){Rt(a,a.r2_1)}function tc(a){Rt(a,a.n_1)}function ac(a){Rt(a,a.v2_1)}function nc(a){Rt(a,a.h5_1)}function ic(a){Rt(a,a.n7_1)}function ec(a){Rt(a,a.y_1)}function rc(a){Rt(a,a.h_1)}function oc(a){Rt(a,a.j9_1)}function sc(a){Rt(a,a.p9_1)}function lc(a){Rt(a,a.u9_1)}function cc(a){Rt(a,a.h7_1)}function rd(a){Rt(a,a.z2_1)}function od(a){Rt(a,a.d3_1)}function sd(a){Rt(a,a.h3_1)}function pl(a){return new Nr(a)}function b1(a,t){for(var n=a.length,i=t.length,e=0,r=t;e<n&&e<i;){var o=e,s=e;e=s+1|0,r[o]=a[s]}return t}function ld(a,t,n){var i=a.slice(0,t);a.$type$!==void 0&&(i.$type$=a.$type$);var e=a.length;if(t>e)for(i.length=t;e<t;){var r=e;e=r+1|0,i[r]=n}return i}function uc(a){a.lastIndex=0}function Br(a){var t=aa(a).toUpperCase();return t.length>1?a:Q(t,0)}function Or(a){return 48<=a&&a<=57?!0:Mt(a,128)<0?!1:e1(a)}function hl(a){return 97<=a&&a<=122||65<=a&&a<=90||48<=a&&a<=57?!0:Mt(a,128)<0?!1:e1(a)||Tv(a)}function ml(a){return Lv(a)}function w1(a){if(!(2<=a&&a<=36))throw k.o("radix "+a+" was not in valid range 2..36");return a}function gl(a,t){return a.toString(w1(t))}function cd(a){var t=$d(a),n;return t==null?q1(a):n=t,n}function bl(a){var t=+a;return(s1(t)&&!ud(a)||t===0&&da(a))&&q1(a),t}function ud(a){switch(a.toLowerCase()){case"nan":case"+nan":case"-nan":return!0;default:return!1}}function _d(a,t){var n=Mt(a,48)>=0&&Mt(a,57)<=0?dn(a,48):Mt(a,65)>=0&&Mt(a,90)<=0?dn(a,65)+10|0:Mt(a,97)>=0&&Mt(a,122)<=0?dn(a,97)+10|0:Mt(a,128)<0?-1:Mt(a,65313)>=0&&Mt(a,65338)<=0?dn(a,65313)+10|0:Mt(a,65345)>=0&&Mt(a,65370)<=0?dn(a,65345)+10|0:r1(a);return n>=t?-1:n}var $s;function Ha(){return $s===l&&new De,$s}function fd(a,t,n){return()=>a.pa(t,n)}function vd(a){return a.f1()}function dd(a){return t=>gd(t,a)}var N1,pd,_c;function hd(){if(_c)return mt;_c=!0,N1=new Ei("IGNORE_CASE",0,"i"),pd=new Ei("MULTILINE",1,"m")}function md(a,t){return ea(a,"",t,l,l,l,zd)}function z1(a,t,n,i){a.lastIndex=n;var e=a.exec(t);if(e==null)return null;var r=tn(e.index,a.lastIndex-1|0);return new He(r,e,i,t)}function gd(a,t){for(var n=0,i=Qt.b1();n<t.length;){var e=n;n=e+1|0;var r=Q(t,e);if(r===92){if(n===t.length)throw k.o("The Char to be escaped is missing");var o=n;n=o+1|0,i.n8(Q(t,o))}else if(r===36){if(n===t.length)throw k.o("Capturing group index is missing");if(Q(t,n)===123){n=n+1|0;var s=bd(t,n);if(n===s)throw k.o("Named capturing group reference should have a non-empty name");if(s===t.length||Q(t,s)!==125)throw k.o("Named capturing group reference is missing trailing '}'");var c=Zt(t,n,s),u=wd(a.kb(),c),_=u==null?null:u.lb_1;i.m8(_==null?"":_),n=s+1|0}else{var f=Q(t,n);if(!(48<=f&&f<=57))throw k.o("Invalid capturing group reference");var v=a.kb(),p=Nd(t,n,v.j1()),h=cd(Zt(t,n,p));if(h>=v.j1())throw Gt.l9("Group with index "+h+" does not exist");var z=v.h1(h),I=z==null?null:z.lb_1;i.m8(I==null?"":I),n=p}}else i.n8(r)}return i.toString()}function bd(a,t){var n=t;t:for(;n<a.length;){if(Q(a,n)===125)break t;n=n+1|0}return n}function wd(a,t){var n=g(a,ki)?a:null,i;if(n==null)throw ua.x6("Retrieving groups by name is not supported on this platform.");i=n;var e=i;return e.mb(t)}function Nd(a,t,n){var i=t+1|0,e=dn(Q(a,t),48);t:for(;;){var r;if(i<a.length){var o=Q(a,i);r=48<=o?o<=57:!1}else r=!1;if(!r)break t;var s=Y(e,10)+dn(Q(a,i),48)|0;if(0<=s&&s<n)e=s,i=i+1|0;else break t}return i}function zd(a){return a.jb_1}function Ed(a){return t=>a.h1(t)}function xd(a,t,n){return Object.prototype.hasOwnProperty.call(t,n)}function kd(a,t){if(t<nn(a.vb_1)){var n=a.vb_1.charCodeAt(t);if(55296<=n&&n<=56319){var i=a.vb_1.charCodeAt(t+1|0);if(56320<=i&&i<=57343)return t+2|0}}return t+1|0}function en(){return hd(),N1}var Ad;function Zt(a,t,n){return Oi(),a.substring(t,n)}function rn(a,t){return Oi(),a.substring(t)}function Id(a,t,n){if(n=n===l?!1:n,Oi(),n){var i=a.length,e=t.length,r=Math.min(i,e);if(r===0)return i-e|0;var o=0;if(o<r)do{var s=o;o=o+1|0;var c=Q(a,s),u=Q(t,s);if(c!==u&&(c=Br(c),u=Br(u),c!==u)){var _=c,f=aa(_).toLowerCase();c=Q(f,0);var v=u,p=aa(v).toLowerCase();if(u=Q(p,0),c!==u)return Mt(c,u)}}while(o<r);return i-e|0}else return jn(a,t)}function E1(a){return Oi(),Bd(a,0,a.length,!1)}function Cd(a,t){return Oi(),Id(a,t,!0)}var fc;function Oi(){if(!fc){fc=!0;var a=Cd;Ad=new Ge(a)}}function j(a,t,n){return n=n===l?!1:n,n?Nl(a,0,t,0,t.length,n):a.startsWith(t,0)}function wl(a,t,n,i){i=i===l?!1:i;var e=new RegExp(Ha().ia(t),i?"gui":"gu"),r=Ha().ja(n);return a.replace(e,r)}function Lr(a,t,n){return n=n===l?!1:n,n?Nl(a,a.length-t.length|0,t,0,t.length,n):a.endsWith(t)}function Fr(a,t,n,i){i=i===l?!1:i;var e=new RegExp(Ha().ia(aa(t)),i?"gui":"gu"),r=aa(n);return a.replace(e,r)}function Nl(a,t,n,i,e,r){return r=r===l?!1:r,Pl(a,t,n,i,e,r)}function Us(){return Mr(),x1}var x1;function Bd(a,t,n,i){if(Mr(),!(t>=0&&n<=a.length&&t<=n)){var e="Failed requirement.";throw k.o(w(e))}for(var r=new Int8Array(Y(n-t|0,3)),o=0,s=t;s<n;){var c=s;s=c+1|0;var u=Q(a,c),_=_a(u);if(_<128){var f=o;o=f+1|0,r[f]=Jt(_)}else if(_<2048){var v=o;o=v+1|0,r[v]=Jt(_>>6|192);var p=o;o=p+1|0,r[p]=Jt(_&63|128)}else if(_<55296||_>=57344){var h=o;o=h+1|0,r[h]=Jt(_>>12|224);var z=o;o=z+1|0,r[z]=Jt(_>>6&63|128);var I=o;o=I+1|0,r[I]=Jt(_&63|128)}else{var y=Sd(a,_,s,n,i);if(y<=0){var q=o;o=q+1|0,r[q]=Us()[0];var F=o;o=F+1|0,r[F]=Us()[1];var L=o;o=L+1|0,r[L]=Us()[2]}else{var Z=o;o=Z+1|0,r[Z]=Jt(y>>18|240);var ut=o;o=ut+1|0,r[ut]=Jt(y>>12&63|128);var H=o;o=H+1|0,r[H]=Jt(y>>6&63|128);var X=o;o=X+1|0,r[X]=Jt(y&63|128),s=s+1|0}}}return r.length===o?r:Pv(r,o)}function Sd(a,t,n,i,e){if(Mr(),!(55296<=t&&t<=56319)||n>=i)return vc(0,n,e);var r=Q(a,n),o=_a(r);return 56320<=o&&o<=57343?65536+((t&1023)<<10)|0|o&1023:vc(0,n,e)}function vc(a,t,n){if(Mr(),n)throw zi.z9("Malformed sequence starting at "+(t-1|0));return-a|0}var dc;function Mr(){dc||(dc=!0,x1=new Int8Array([-17,-65,-67]))}function yd(a){return t=>t===a?"(this Collection)":na(t)}var La;function qd(a,t){return pc(a,t.a2())+"="+pc(a,t.b2())}function pc(a,t){return t===a?"(this Map)":na(t)}function hc(a,t){var n=a.f2(),i;t:{for(var e=n.d1();e.e1();){var r=e.f1();if(T(r.a2(),t)){i=r;break t}}i=null}return i}var Pd;function Rd(a){return t=>qd(a,t)}var Si;function Td(a){if(a.g1())return[];for(var t=a.j1(),n=Array(t),i=a.d1(),e=0;i.e1();){var r=e;e=r+1|0,n[r]=i.f1()}return n}function vt(a){return a.length>0?i1(a):dt()}function dt(){return Ld()}function Od(a){return tn(0,a.j1()-1|0)}var yi;var tl;function Ld(){return tl===l&&new $e,tl}function k1(a){return a.j1()-1|0}function zl(a){switch(a.j1()){case 0:return dt();case 1:return fa(a.h1(0));default:return a}}function Fd(){throw hi.w9("Index overflow has happened.")}function st(a,t){var n;return g(a,N)?n=a.j1():n=t,n}function Md(a,t){if(g(a,tr))return a.fc(t);var n;t:{var i=a.d2(t);if(i==null&&!a.c2(t))throw rt.z("Key "+na(t)+" is missing in the map.");n=i==null||i!=null?i:S();break t}return n}function El(a,t){return Md(a,t)}function Wa(){var a=jd();return g(a,At)?a:S()}function A1(a,t){var n;if(a.g1())n=Ud(t);else{var i=ta.a9(a);C1(i,t),n=i}return n}function I1(a){return a.length>0?Dd(a,ta.z8(a.length)):Wa()}var al;function jd(){return al===l&&new ar,al}function Ud(a){if(g(a,N)){var t;switch(a.j1()){case 0:t=Wa();break;case 1:var n;g(a,Yt)?n=a.h1(0):n=a.d1().f1(),t=Mv(n);break;default:t=mc(a,ta.z8(a.j1()));break}return t}return Kd(mc(a,ta.y8()))}function C1(a,t){for(var n=t.d1();n.e1();){var i=n.f1(),e=i.lc(),r=i.mc();a.x4(e,r)}}function Dd(a,t){return B1(t,a),t}function mc(a,t){return C1(t,a),t}function Kd(a){var t;switch(a.j1()){case 0:t=Wa();break;case 1:t=a;break;default:t=a;break}return t}function B1(a,t){for(var n=0,i=t.length;n<i;){var e=t[n];n=n+1|0;var r=e.lc(),o=e.mc();a.x4(r,o)}}function Hd(a){var t=it.e6(a.length);return B1(t,a),t}function Gd(a,t){return Yd(a,t,!0)}function Yd(a,t,n){for(var i=!1,e=a.d1();e.e1();)t(e.f1())===n&&(e.z3(),i=!0);return i}function xl(a,t){if(g(t,N))return a.m1(t);for(var n=!1,i=t.d1();i.e1();){var e=i.f1();a.t(e)&&(n=!0)}return n}function Wd(a,t){return new ur(a,t)}function gc(a){for(;a.sc_1.e1();){var t=a.sc_1.f1();if(a.vc_1.yc_1(t)===a.vc_1.xc_1)return a.uc_1=t,a.tc_1=1,mt}a.tc_1=0}function Xd(){return kl}function bc(a){a.dd_1=a.ed_1===-2?a.fd_1.gd_1():a.fd_1.hd_1(ia(a.dd_1)),a.ed_1=a.dd_1==null?0:1}var kl;function Fa(){return il()}function va(a){return zf(a)}var nl;function il(){return nl===l&&new fr,nl}function Qd(a){switch(a.j1()){case 0:return Fa();case 1:return Un(a.d1().f1());default:return a}}function Zd(a){return kc(a,Wt.d7(a.length))}function Al(a,t){return a===t?0:a==null?-1:t==null?1:jn(a!=null&&Sv(a)?a:S(),t)}function Vd(a,t,n){var i;if(n>0)i=a>=t?t:t-wc(t,a,n)|0;else if(n<0)i=a<=t?t:t+wc(a,t,-n|0)|0;else throw k.o("Step is zero.");return i}function wc(a,t,n){return Ds(Ds(a,n)-Ds(t,n)|0,n)}function Ds(a,t){var n=a%t|0;return n>=0?n:n+t|0}var el;function S1(){return el===l&&new vr,el}var Il;function Jd(a,t){if(!a)throw k.o("Step must be positive, was: "+w(t)+".")}function y1(a,t,n){n!=null?a.c1(n(t)):t==null||yt(t)?a.c1(t):t instanceof xe?a.n8(t.od_1):a.c1(w(t))}function Cl(a,t,n){if(n=n===l?!1:n,a===t)return!0;if(!n)return!1;var i=Br(a),e=Br(t),r;if(i===e)r=!0;else{var o=aa(i).toLowerCase(),s=Q(o,0),c=aa(e).toLowerCase();r=s===Q(c,0)}return r}function $d(a){return tp(a,10)}function q1(a){throw pi.r9("Invalid number format: '"+a+"'")}function tp(a,t){w1(t);var n=a.length;if(n===0)return null;var i,e,r,o=Q(a,0);if(Mt(o,48)<0){if(n===1)return null;if(i=1,o===45)e=!0,r=-2147483648;else if(o===43)e=!1,r=-2147483647;else return null}else i=0,e=!1,r=-2147483647;var s=-59652323,c=s,u=0,_=i;if(_<n)do{var f=_;_=_+1|0;var v=_d(Q(a,f),t);if(v<0)return null;if(u<c)if(c===s){if(c=r/t|0,u<c)return null}else return null;if(u=Y(u,t),u<(r+v|0))return null;u=u-v|0}while(_<n);return e?u:-u|0}function Xa(a,t,n,i){if(n=n===l?!1:n,i=i===l?0:i,t.length===1)return ap(a,aa(t[0]),n,i);for(var e=Mf(np(a,t,l,n,i)),r=E.s(st(e,10)),o=e.d1();o.e1();){var s=o.f1(),c=ip(a,s);r.t(c)}return r}function Nn(a,t){return ep(a,t)?rn(a,P(t)):a}function Ea(a,t,n){n=n===l?a:n;var i=yl(a,t);return i===-1?n:Zt(a,0,i)}function P1(a,t,n){n=n===l?a:n;var i=yl(a,t);return i===-1?n:Zt(a,i+1|0,a.length)}function Bl(a,t,n){return n=n===l?32:n,w(rp(yt(a)?a:S(),t,n))}function xa(a,t,n){n=n===l?!1:n;var i;return typeof t=="string"?i=Fn(a,t,l,n)>=0:i=O1(a,t,0,P(a),n)>=0,i}function on(a,t){var n=yt(a)?a:S(),i;t:{var e=P(n)-1|0;if(0<=e)do{var r=e;e=e+-1|0;var o=Pt(n,r);if(!Ef(t,o)){i=Oa(n,0,r+1|0);break t}}while(0<=e);i=""}return w(i)}function Fn(a,t,n,i){n=n===l?0:n,i=i===l?!1:i;var e,r;return i?r=!0:r=typeof a!="string",r?e=O1(a,t,n,P(a),i):e=a.indexOf(t,n),e}function jr(a){return new wr(a)}function da(a){var t;t:{for(var n=0;n<P(a);){var i=Pt(a,n);if(n=n+1|0,!ml(i)){t=!1;break t}}t=!0}return t}function Ur(a,t,n,i){n=n===l?nn(a):n,i=i===l?!1:i;var e,r;if(i?r=!0:r=typeof a!="string",r){var o=It([t]);e=sp(a,o,n,i)}else{var s=aa(t);e=a.lastIndexOf(s,n)}return e}function an(a,t,n){return n=n===l?!1:n,yl(a,t,l,n)>=0}function Sl(a,t,n){n=n===l?a:n;var i=Fn(a,t);return i===-1?n:Zt(a,i+t.length|0,a.length)}function R1(a,t,n){n=n===l?a:n;var i=Ur(a,t);return i===-1?n:Zt(a,0,i)}function T1(a,t,n){n=n===l?a:n;var i=Ur(a,t);return i===-1?n:Zt(a,i+1|0,a.length)}function ap(a,t,n,i){ql(i);var e=0,r=Fn(a,t,e,n);if(r===-1||i===1)return fa(w(a));var o=i>0,s=E.s(o?$a(i,10):10);t:do{var c=e,u=r,_=w(Oa(a,c,u));if(s.t(_),e=r+t.length|0,o&&s.j1()===(i-1|0))break t;r=Fn(a,t,e,n)}while(r!==-1);var f=e,v=P(a),p=w(Oa(a,f,v));return s.t(p),s}function np(a,t,n,i,e){return n=n===l?0:n,i=i===l?!1:i,e=e===l?0:e,ql(e),new br(a,n,e,lp(t,i))}function ip(a,t){return w(Oa(a,t.eb(),t.fb()+1|0))}function ep(a,t,n){n=n===l?!1:n;var i,e;return n?e=!1:e=typeof a=="string",e?i=typeof t=="string":i=!1,i?j(a,t):Pl(a,0,t,0,P(t),n)}function yl(a,t,n,i){n=n===l?0:n,i=i===l?!1:i;var e,r;if(i?r=!0:r=typeof a!="string",r){var o=It([t]);e=F1(a,o,n,i)}else{var s=aa(t);e=a.indexOf(s,n)}return e}function rp(a,t,n){if(n=n===l?32:n,t<0)throw k.o("Desired length "+t+" is less than zero.");if(t<=P(a))return Oa(a,0,P(a));var i=Qt.q8(t),e=1,r=t-P(a)|0;if(e<=r)do{var o=e;e=e+1|0,i.n8(n)}while(o!==r);return i.c1(a),i}function O1(a,t,n,i,e,r){r=r===l?!1:r;var o=r?Lf($a(n,nn(a)),Ya(i,0)):tn(Ya(n,0),$a(i,P(a))),s;if(typeof a=="string"?s=typeof t=="string":s=!1,s){var c=o.r1_1,u=o.s1_1,_=o.t1_1;if(_>0&&c<=u||_<0&&u<=c)do{var f=c;if(c=c+_|0,Nl(t,0,a,f,t.length,e))return f}while(f!==u)}else{var v=o.r1_1,p=o.s1_1,h=o.t1_1;if(h>0&&v<=p||h<0&&p<=v)do{var z=v;if(v=v+h|0,Pl(t,0,a,z,P(t),e))return z}while(z!==p)}return-1}function ra(a){var t=0,n=P(a)-1|0,i=!1;t:for(;t<=n;){var e=i?n:t,r=Pt(a,e),o=ml(r);if(!i)o?t=t+1|0:i=!0;else if(o)n=n-1|0;else break t}return Oa(a,t,n+1|0)}var op;function nn(a){return P(a)-1|0}function sp(a,t,n,i){n=n===l?nn(a):n,i=i===l?!1:i;var e;if(!i&&t.length===1?e=typeof a=="string":e=!1,e){var r=xc(t),o=aa(r);return a.lastIndexOf(o,n)}var s=$a(n,nn(a));if(0<=s)do{var c=s;s=s+-1|0;var u=Pt(a,c),_;t:{for(var f=0,v=t.length;f<v;){var p=t[f];if(f=f+1|0,Cl(p,u,i)){_=!0;break t}}_=!1}if(_)return c}while(0<=s);return-1}function L1(a){var t;t:{var n=0,i=P(a)-1|0;if(n<=i)do{var e=n;n=n+1|0;var r=Pt(a,e);if(!ml(r)){t=Oa(a,e,P(a));break t}}while(n<=i);t=""}return t}function ql(a){if(!(a>=0)){var t="Limit must be non-negative, but was "+a;throw k.o(w(t))}return mt}function Nc(a){if(a.zd_1<0)a.xd_1=0,a.ae_1=null;else{var t,n;if(a.ce_1.fe_1>0?(a.be_1=a.be_1+1|0,n=a.be_1>=a.ce_1.fe_1):n=!1,n?t=!0:t=a.zd_1>P(a.ce_1.de_1),t)a.ae_1=tn(a.yd_1,nn(a.ce_1.de_1)),a.zd_1=-1;else{var i=a.ce_1.ge_1(a.ce_1.de_1,a.zd_1);if(i==null)a.ae_1=tn(a.yd_1,nn(a.ce_1.de_1)),a.zd_1=-1;else{var e=i.lc(),r=i.mc();a.ae_1=sl(a.yd_1,e),a.yd_1=e+r|0,a.zd_1=a.yd_1+(r===0?1:0)|0}}a.xd_1=1}}function F1(a,t,n,i){n=n===l?0:n,i=i===l?!1:i;var e;if(!i&&t.length===1?e=typeof a=="string":e=!1,e){var r=xc(t),o=aa(r);return a.indexOf(o,n)}var s=Ya(n,0),c=nn(a);if(s<=c)do{var u=s;s=s+1|0;var _=Pt(a,u),f;t:{for(var v=0,p=t.length;v<p;){var h=t[v];if(v=v+1|0,Cl(h,_,i)){f=!0;break t}}f=!1}if(f)return u}while(u!==c);return-1}function Pl(a,t,n,i,e,r){if(i<0||t<0||t>(P(a)-e|0)||i>(P(n)-e|0))return!1;var o=0;if(o<e)do{var s=o;if(o=o+1|0,!Cl(Pt(a,t+s|0),Pt(n,i+s|0),r))return!1}while(o<e);return!0}function lp(a,t){return(n,i)=>{var e=F1(n,a,i,t);return e<0?null:lt(e,1)}}var we;function lt(a,t){return new Er(a,t)}St(si,"CharSequence");St(hn,"Comparable");d(li,"Number");d(ci,"Error",ci.g9);d(Ne,"IrLinkageError");d(ze);d(Ee);d(xe,"Char",l,l,[hn]);St(N,"Collection");St(Yt,"List",l,l,[N]);St($t,"Set",l,l,[N]);St(wa,"Entry");St(At,"Map");St(ca,"MutableIterable");$(ke);d(Ut,"Enum",l,l,[hn]);$(Ae);d(b,"Long",l,l,[li,hn]);St(qa,"FunctionAdapter");J(Ie,"Digit");J(Ce,"Letter");St(Pa,"Comparator");J(Be,"Unit");d(Ga,"AbstractCollection",l,l,[N]);d(mn,"AbstractMutableCollection",l,l,[Ga,N,ca]);d(ui,"IteratorImpl");d(Se,"ListIteratorImpl");d(_i,"AbstractMutableList",l,l,[mn,N,ca,Yt]);d(fi,"AbstractMap",l,l,[At]);d(vi,"AbstractMutableMap",l,l,[fi,At]);d(Ra,"AbstractMutableSet",l,l,[mn,$t,N,ca]);$(ye);St(qn,"RandomAccess");d(E,"ArrayList",E.i1,l,[_i,N,ca,Yt,qn]);d(it,"HashMap",it.q5,l,[vi,At]);d(qe,"HashMapKeys",l,l,[$t,N,ca,Ra]);d(Pe,"HashMapEntrySetBase",l,l,[$t,N,ca,Ra]);d(Re,"HashMapEntrySet");d(Te);d(Oe,"HashMapKeysDefault");d(Wt,"HashSet",Wt.z6,l,[Ra,$t,N,ca]);$(Le);d(di,"Itr");d(Fe,"KeysItr");d(Me,"EntriesItr");d(je,"EntryRef",l,l,[wa]);St(Ue,"InternalMap");dv(Na).u6=wf;d(Na,"InternalHashMap",Na.b6,l,[Ue]);d(ta,"LinkedHashMap",ta.y8,l,[it,At]);d(Xt,"LinkedHashSet",Xt.n1,l,[Wt,$t,N,ca]);d(gn,"Exception",gn.c9);d(Dt,"RuntimeException",Dt.e9);d(k,"IllegalArgumentException",k.d9);d(Ta,"IllegalStateException",Ta.f9);d(ua,"UnsupportedOperationException",ua.i5);d(rt,"NoSuchElementException",rt.y3);d(Gt,"IndexOutOfBoundsException",Gt.k9);d(pi,"NumberFormatException",pi.q9);d(hi,"ArithmeticException",hi.v9);d(Pn,"ConcurrentModificationException",Pn.a8);d(mi,"NullPointerException",mi.a3);d(gi,"NoWhenBranchMatchedException",gi.e3);d(bi,"ClassCastException",bi.i3);St(wi,"KProperty1");St(Ni,"KProperty0");d(zi,"CharacterCodingException",zi.aa);d(Qt,"StringBuilder",Qt.b1,l,[si]);$(De);d(R,"Regex");d(Ei,"RegexOption");d(xi,"MatchGroup");St(ki,"MatchNamedGroupCollection",l,l,[N]);d(Ke,l,l,l,[ki,Ga]);d(He);d(Ge,"sam$kotlin_Comparator$0",l,l,[Pa,qa]);$(Ye);d(We);$(Xe);d(Qe,"AbstractSet",l,l,[Ga,$t]);d(Ze);$(Ve);J(Je,"EmptyIterator");J($e,"EmptyList",l,l,[Yt,qn]);St(tr,"MapWithDefault",l,l,[At]);J(ar,"EmptyMap",l,l,[At]);d(nr,"IntIterator");d(ir);d(er,"TransformingSequence");d(rr);d(or,"FilteringSequence");St(Rn,"DropTakeSequence");d(sr);d(lr,"TakeSequence",l,l,[Rn]);d(cr);d(ur,"GeneratorSequence");J(_r,"EmptySequence",l,l,[Rn]);J(fr,"EmptySet",l,l,[$t]);$(vr);d(Ai,"IntProgression");d(Tn,"IntRange");d(dr,"IntProgressionIterator");$(pr);J(hr,"State");d(mr,"LinesIterator");d(gr);d(br,"DelimitedRangesSequence");d(wr);d(Nr,"UnsafeLazyImpl");J(zr,"UNINITIALIZED_VALUE");d(Er,"Pair");Uf=new ke;mt=new Be;be=null;Bi=new Le;La=new Ye;Pd=new Xe;Si=new Ve;yi=new Je;kl=new _r;Il=new pr;op=new hr;we=new zr;var m=Math.imul,Mi=class a{constructor(t,n,i,e,r,o,s,c,u,_,f,v){t=t===l?Fa():t,n=n===l?Kl().ne_1:n,i=i===l?!0:i,e=e===l?!1:e,r=r===l?Fa():r,o=o===l?Fa():o,s=s===l?new Jn:s,c=c===l?!1:c,u=u===l?!1:u,_=_===l?10:_,f=f===l?!1:f,v=v===l?60:v,this.oe_1=t,this.pe_1=n,this.qe_1=i,this.re_1=e,this.se_1=r,this.te_1=o,this.ue_1=s,this.ve_1=c,this.we_1=u,this.xe_1=_,this.ye_1=f,this.ze_1=v}toString(){return"Settings(selectedIssuers="+w(this.oe_1)+", messagingPackages="+w(this.pe_1)+", analyzeMessages="+this.qe_1+", investAlerts="+this.re_1+", chatPackages="+w(this.se_1)+", mailPackages="+w(this.te_1)+", rules="+this.ue_1.toString()+", sideChannels="+this.ve_1+", autoHangUp="+this.we_1+", autoHangUpDelaySeconds="+this.xe_1+", autoHangUpAlways="+this.ye_1+", pauseSeconds="+this.ze_1+")"}hashCode(){var t=K(this.oe_1);return t=m(t,31)+K(this.pe_1)|0,t=m(t,31)+V(this.qe_1)|0,t=m(t,31)+V(this.re_1)|0,t=m(t,31)+K(this.se_1)|0,t=m(t,31)+K(this.te_1)|0,t=m(t,31)+this.ue_1.hashCode()|0,t=m(t,31)+V(this.ve_1)|0,t=m(t,31)+V(this.we_1)|0,t=m(t,31)+this.xe_1|0,t=m(t,31)+V(this.ye_1)|0,t=m(t,31)+this.ze_1|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!T(this.oe_1,t.oe_1)||!T(this.pe_1,t.pe_1)||this.qe_1!==t.qe_1||this.re_1!==t.re_1||!T(this.se_1,t.se_1)||!T(this.te_1,t.te_1)||!this.ue_1.equals(t.ue_1)||this.ve_1!==t.ve_1||this.we_1!==t.we_1||this.xe_1!==t.xe_1||this.ye_1!==t.ye_1||this.ze_1!==t.ze_1)}},Dr=class{constructor(){Ol=this,this.kf_1=new b(1728e5,0),this.lf_1="~inv ",this.mf_1=new b(72e5,0)}of(t){var n=Ec(W_().qf(E1("scudo:"+t)),10);return ea(n,"",l,l,l,l,cp)}nf(t,n){var i;return P(t)===0?i=this.of(n):i=this.of(t+":"+n),i}},ji=class{constructor(t,n){Fo(),t=t===l?new b(2592e5,0):t,n=n===l?new b(18e5,0):n,this.af_1=t,this.bf_1=n,this.cf_1="",this.df_1=it.q5();var i=this,e=new b(0,-2147483648);i.ef_1=xt(e,kt(2)),this.ff_1=null;var r=this,o=new b(0,-2147483648);r.gf_1=xt(o,kt(2));var s=this,c=new b(0,-2147483648);s.hf_1=xt(c,kt(2));var u=this;u.if_1=new eo(_p(this)),this.jf_1=Wt.z6()}},Kr=class{constructor(){Ll=this,this.qj_1=new b(2e4,0),this.rj_1=vt([Do(),Uo(),Ko(),Ho()]),this.sj_1=vt([Vn(),ln(),f0(),Fi(),Vi(),Yn(),Gn(),Po(),Ji(),kn(),$i(),p0(),_0(),D_(),Zi(),te(),ae(),ne(),Go()]),this.tj_1=R.sa("giroconto|tra i tuoi conti|fra i tuoi conti|verso (?:un |il )?tuo conto|conto deposito|salvadanaio|\\bpac\\b|piano di accumulo"),this.uj_1=new b(216e5,0),this.vj_1=new b(12e5,0),this.wj_1=3,this.xj_1=new b(864e5,0),this.yj_1=new b(18e5,0),this.zj_1=new b(6e5,0),this.ak_1=new b(18e4,0),this.bk_1=new b(6e5,0),this.ck_1=new b(216e5,0)}},Hr=class{constructor(t,n,i,e,r,o,s,c){pp(),i=i===l?null:i,e=e===l?new ji:e,r=r===l?new ti:r,o=o===l?new $n:o,s=s===l?Iu().pk_1:s,c=c===l?new Xi:c,this.rf_1=t,this.sf_1=n,this.tf_1=e,this.uf_1=s,this.vf_1=c,this.wf_1=new Co(this.rf_1,i),this.xf_1=new oo(this.rf_1),this.yf_1=new Gi(r),this.zf_1=new no(this.rf_1,this.sf_1.oe_1,this.sf_1.pe_1,this.sf_1.ue_1,o),this.ag_1=it.q5(),this.bg_1=Fa();var u=this,_=new b(0,-2147483648);u.cg_1=xt(_,kt(2));var f=this,v=new b(0,-2147483648);f.dg_1=xt(v,kt(2)),this.eg_1=null,this.fg_1=null,this.gg_1=E.i1(),this.hg_1=it.q5(),this.ig_1=it.q5();var p=this,h=new b(0,-2147483648);p.jg_1=xt(h,kt(2));var z=this,I=new b(0,-2147483648);z.kg_1=xt(I,kt(2)),this.lg_1=it.q5();var y=this;y.mg_1=hp;var q=this,F=new b(0,-2147483648);q.ng_1=xt(F,kt(2));var L=this;L.og_1=new Eo(this.wf_1,mp(this))}vk(t){var n=this.wf_1.bl(new xo(t)),i;if(fp(this,t,n)){var e=xn(),r=n.qg_1;i=n.cl(e,r==null?Y_():r,Pc(n.rg_1,p0()))}else i=n;var o=i;if(!o.pg_1.equals(sn())){for(var s=this.dl(o),c=this.uf_1.el(t),u=E.i1(),_=c.d1();_.e1();){var f=_.f1();f.gl_1.equals(W1())&&u.t(f)}var v;t:{var p=u.d1();if(!p.e1()){v=null;break t}var h=p.f1();if(!p.e1()){v=h;break t}var z=h.hl_1;do{var I=p.f1(),y=I.hl_1;jn(z,y)<0&&(h=I,z=y)}while(p.e1());v=h}var q=v,F;if(q==null)return lt(o,s);F=q;var L=F,Z=El(this.uf_1.gk_1,L.il_1),ut=L.hl_1.i2(s.ml_1)>0?L.hl_1:s.ml_1,H=Ic(Pi(bn(Z.pj_1,2),bn(o.wl(),1))),X,ot=s.pl_1;return ot instanceof Hi?X=Z.oj_1:X=s.ql_1,lt(o,s.xl(l,ut,Z.nj_1,H,l,X))}var Ct=oa().mh(t).zg_1,G;t:{for(var pt=Ct.d1();pt.e1();){var tt=pt.f1(),_t=this.yl(xa(tt.nh_1,"://")?tt.nh_1:"https://"+tt.nh_1);if(_t!=null){G=_t;break t}}G=null}var at=G;if(at!=null)return lt(o,at);for(var wt=this.uf_1.el(t),Nt=E.i1(),zt=wt.d1();zt.e1();){var Lt=zt.f1();Lt.gl_1.equals(W1())&&Nt.t(Lt)}var Ft;t:{var qt=Nt.d1();if(!qt.e1()){Ft=null;break t}var ht=qt.f1();if(!qt.e1()){Ft=ht;break t}var et=ht.hl_1;do{var nt=qt.f1(),Bt=nt.hl_1;jn(et,Bt)<0&&(ht=nt,et=Bt)}while(qt.e1());Ft=ht}var ft=Ft;if(ft!=null)return lt(o,dp(this,ft.hl_1,El(this.uf_1.gk_1,ft.il_1),l,!1));var Et=Kh().gm(t);return Et.j1()<2?lt(o,null):lt(o,new Za(mu(),Hn(),"Annuncio da controllare",vt(["Ha segni che si vedono spesso nelle truffe sugli annunci: "+ea(bn(Et,3),", ")+".","Prima di pagare guarda di persona quello che compri. Non mandare caparre o ricariche e resta nella chat del sito di annunci."]),ct,"Non pago prima di vedere"))}yl(t){var n=this.og_1.jm(t),i;if(n==null)return null;i=n;var e=i,r;switch(e.km_1.h2_1){case 0:r=new Za(Rl(),xn(),"Sito segnalato come truffa",vt(["L'indirizzo "+e.lm_1+" \xE8 tra quelli gi\xE0 segnalati.","Non scrivere dati, codici o password."]),ct,"Non lo apro");break;case 1:r=new Za(Rl(),xn(),"Indirizzo truccato",vt(["Il link mostra un nome, ma porta a "+e.lm_1+".","\xC8 un trucco tipico delle truffe: non aprirlo."]),ct,"Non lo apro");break;case 2:var o=ia(e.mm_1),s=Rl(),c=Hn(),u="L'indirizzo "+e.lm_1+" contiene il nome di "+o.nm()+", ma non \xE8 tra i suoi siti che ho in archivio",_=Sr(o.nk_1),f;_==null?f=null:f=" ("+_+").";var v=f;r=new Za(s,c,"Controlla l'indirizzo prima di continuare",vt([u+(v==null?".":v),"Se ti chiede codici, PIN o password, fermati: apri tu l'app o il sito della banca."]),ct,"Non lo apro",l,l,l,l,o.jk_1);break;default:_l();break}return r}dl(t){var n=Ac(t.ug_1),i=n==null?null:n.om(),e;n!=null&&i!=null?e=new Ki(n.jk_1,i.qm_1,"Chiama tu "+n.nm()):e=null;var r=e,o=t.pg_1.equals(xn()),s=o?"Possibile truffa":"Messaggio da controllare",c=bn(t.wl(),2),u=t.qg_1,_;switch(u==null?-1:u.h2_1){case 0:var f=s+": finta banca",v=t.rg_1.y1(ai())&&!t.rg_1.y1(cn())&&t.tg_1.g1()?"Se sei al telefono, riattacca e chiama tu la banca, al numero che conosci gi\xE0: sul retro della carta o nell'app.":"Non aprire link e non chiamare numeri scritti nel messaggio.",p=r==null?ct:r,h=r==null?null:r.ym_1;_=Tt(t,this,c,n,f,v,p,h==null?"Non fare nulla di ci\xF2 che chiede":h);break;case 1:var z=s+": numero da non chiamare",I=r==null?ct:r,y=r==null?null:r.ym_1;_=Tt(t,this,c,n,z,"Non chiamare il numero scritto nel messaggio.",I,y==null?"Non chiamare quel numero":y);break;case 10:_=Tt(t,this,c,n,s+": falso acquirente","Per ricevere soldi non devi aprire link, dare i dati della carta o andare allo sportello. Resta nella chat del sito di annunci.",ct,"Non apro link e non do dati");break;case 13:_=Tt(t,this,c,n,s+": soldi chiesti in anticipo","Non mandare caparre, acconti o ricariche a chi non hai incontrato. Prima guarda di persona quello che compri.",ct,"Non pago in anticipo");break;case 11:_=Tt(t,this,c,n,s+": vogliono il tuo account","Non mandare a nessuno un codice arrivato a te e non aprire il link: servono a rubarti WhatsApp o un altro account. Se scrive un amico, chiamalo a voce.",ct,"Non mando codici");break;case 12:_=Tt(t,this,c,n,s+": richiesta di soldi o carte regalo","Chi chiede soldi, ricariche o carte regalo senza essersi mai fatto vedere di persona sta truffando.",ct,"Non mando soldi n\xE9 codici");break;case 2:_=Tt(t,this,c,n,s+": finto familiare","Prima di tutto chiama il numero di sempre di tuo figlio o di tua figlia.",vu,"Chiama il numero di sempre");break;case 3:_=Tt(t,this,c,n,s+": finta autorit\xE0","Carabinieri e Polizia non chiedono mai bonifici, contanti o gioielli.",ct,"Non consegnare e non pagare nulla");break;case 15:_=Tt(t,this,c,n,s+": codice da non digitare","Non digitare sul tastierino codici con asterisco e cancelletto dettati da altri: mandano le tue chiamate a un altro numero.",ct,"Non digito quel codice");break;case 14:_=Tt(t,this,c,n,s+": app da non installare","Non installare e non aggiornare app da un link o da un file. Le app vere si prendono solo dallo store del telefono.",ct,"Non installo nulla");break;case 8:_=Tt(t,this,c,n,s+": controllo a distanza","Non installare app e non condividere lo schermo su richiesta di altri.",ct,"Non installare nulla");break;case 5:_=Tt(t,this,c,n,s+": guadagni facili","Chi promette guadagni facili o chiede soldi per sbloccarne altri sta truffando.",ct,"Non rispondere e non versare nulla");break;case 6:_=Tt(t,this,c,n,s+": falso premio o rimborso",t.rg_1.y1(cn())?"Premi e rimborsi veri non arrivano con un link da aprire.":"Per ricevere un premio o un rimborso vero non servono dati, codici o pagamenti.",ct,t.rg_1.y1(cn())?"Non aprire il link":"Non do dati n\xE9 codici");break;case 7:_=Tt(t,this,c,n,s+": falso pagamento","Pedaggi, bollette, multe, caparre e spese di dogana per un pacco non si pagano da un link ricevuto per messaggio.",ct,"Non aprire il link e non pagare");break;case 4:_=Tt(t,this,c,n,s+": link da non aprire","Non aprire il link. Se serve, entra tu dal sito o dall'app che usi sempre.",ct,"Non aprire il link");break;case 9:case-1:_=Tt(t,this,c,n,s,"Non fare nulla di ci\xF2 che il messaggio chiede prima di aver chiesto a una persona di fiducia.",ct,"Fermati e chiedi a qualcuno");break;default:_l();break}return _}},Gr=class{constructor(){Fl=this,this.qh_1="ZIA-GIULY-REGOLE-1",this.rh_1="== registro ==",this.sh_1="== modello ==",this.th_1="== segnalati ==",this.uh_1="== app ==",this.vh_1="== ricette ==",this.wh_1=2097152,this.xh_1="MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEnryhCWMvCf8jiOsSpN2W7IfbQYBaWe5/CUprGO2PMR04Ih1H2zjiKEJEToACoMvngDeJizsSzHpdKROYIAYksw==",this.yh_1="MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEBxb4BOnsd6BKEMVD06BJ868NCGwiRyEtjYen24Al0MgEFkvpU+f6shki8OxqV4tpJUuynvAPPWCCB5h5puJATA==",this.zh_1=dt(),this.ai_1=3}bi(t){var n=Fo(),i=t.toLowerCase();return n.of("host:"+Nn(on(i,It([46])),"www."))}},Yr=class{constructor(){Ml=this,this.zm_1=new Ui(dt(),Fa(),Wa(),Wa()),this.an_1=5e3,this.bn_1=R.sa("[A-Za-z][A-Za-z0-9_]*(\\.[A-Za-z0-9_]+)+")}cn(t){var n=E.i1(),i=it.q5(),e=Wt.z6(),r=it.q5(),o=0,s=jr(t).d1();t:for(;s.e1();){var c=s.f1();if(da(c)||j(c,"#"))continue t;if(o=o+1|0,!(o<=5e3)){var u="Troppe righe nell'elenco delle app";throw k.o(w(u))}var _=Xa(c,It([9]));switch(_.h1(0)){case"F":var f;if(_.j1()>=4&&j(_.h1(1),"X_")){var v=_.h1(2);f=!da(v)}else f=!1;if(!f){var p="Riga app non valida: "+c;throw k.o(w(p))}for(var h=Xa(_.h1(3),It([59])),z=E.i1(),I=h.d1();I.e1();){var y=I.f1();da(y)||z.t(y)}var q=z,F;if(q.g1())F=!1;else{var L;a:{var Z;if(g(q,N)?Z=q.g1():Z=!1,Z){L=!0;break a}for(var ut=q.d1();ut.e1();){var H=ut.f1();if(!Mo().bn_1.ta(H)){L=!1;break a}}L=!0}F=L}if(!F){var X="Pacchetto non valido: "+c;throw k.o(w(X))}var ot=new Di(_.h1(1),_.h1(2),fa(_.h1(2)),qi(q),dt(),dt());n.t(ot);for(var Ct=q.d1();Ct.e1();){var G=Ct.f1();if(i.x4(G,ot)!=null){var pt="Pacchetto ripetuto: "+G;throw k.o(w(pt))}}break;case"R":if(!(_.j1()>=2&&this.bn_1.ta(_.h1(1)))){var tt="Riga app non valida: "+c;throw k.o(w(tt))}e.t(_.h1(1));break;case"P":if(!(_.j1()>=3&&this.bn_1.ta(_.h1(2)))){var _t="Riga app non valida: "+c;throw k.o(w(_t))}var at=_.h1(2),wt=_.h1(1);r.x4(at,wt);break;default:throw k.o("Tipo di riga sconosciuto: "+c)}}for(var Nt=E.s(st(n,10)),zt=n.d1();zt.e1();){var Lt=zt.f1(),Ft=Lt.jk_1;Nt.t(Ft)}if(Ri(Nt).j1()!==n.j1()){var qt="Id app ripetuto";throw k.o(w(qt))}var ht,et;t:{var nt;if(g(e,N)?nt=e.g1():nt=!1,nt){et=!0;break t}for(var Bt=e.d1();Bt.e1();){var ft=Bt.f1();if((g(i,At)?i:S()).c2(ft)){et=!1;break t}}et=!0}if(et){var Et=r.e2(),Vt;t:{var ka;if(g(Et,N)?ka=Et.g1():ka=!1,ka){Vt=!0;break t}for(var sa=Et.d1();sa.e1();){var ha=sa.f1(),Aa;if((g(i,At)?i:S()).c2(ha)?Aa=!0:Aa=e.y1(ha),Aa){Vt=!1;break t}}Vt=!0}ht=Vt}else ht=!1;if(!ht){var ma="Pacchetto in due elenchi";throw k.o(w(ma))}return new Ui(n,e,r,i)}dn(){var t=s0().fn().d2("app.tsv"),n;if(t==null)throw Ta.w2("app.tsv mancante");return n=t,this.cn(n)}},Ui=class{constructor(t,n,i,e){Mo(),this.gn_1=t,this.hn_1=n,this.in_1=i,this.jn_1=e;for(var r=this,o=this.gn_1,s=Ya(st(o,10),16),c=ta.z8(s),u=o.d1();u.e1();){var _=u.f1(),f=_.jk_1;c.x4(f,_)}r.kn_1=c}ln(){return this.jn_1.e2()}},Wn=class extends Ut{},Wr=class a{constructor(t,n,i,e,r,o){this.pm_1=t,this.qm_1=n,this.rm_1=i,this.sm_1=e,this.tm_1=r,this.um_1=o;var s=this;s.vm_1=this.sm_1.toLowerCase()}mn(){return xa(this.vm_1,"estero")||xa(this.vm_1,"usa")}nn(){return xa(this.vm_1,"italia")||xa(this.vm_1,"cellular")||xa(this.vm_1,"mobile")||xa(this.vm_1,"fisso")||xa(this.vm_1,"non indicato")||!this.mn()&&this.vm_1!=="sms"&&this.vm_1!=="in uscita"}on(){var t=this.rm_1.toLowerCase();return xa(t,"blocc")}pn(){var t=this.um_1.toLowerCase();return j(t,"banca")}qn(){return this.vm_1!=="sms"&&this.vm_1!=="in uscita"}toString(){return"Line(rowId="+this.pm_1+", e164="+this.qm_1+", purpose="+this.rm_1+", callingFrom="+this.sm_1+", direction="+this.tm_1.toString()+", holder="+this.um_1+")"}hashCode(){var t=D(this.pm_1);return t=m(t,31)+D(this.qm_1)|0,t=m(t,31)+D(this.rm_1)|0,t=m(t,31)+D(this.sm_1)|0,t=m(t,31)+this.tm_1.hashCode()|0,t=m(t,31)+D(this.um_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.pm_1!==t.pm_1||this.qm_1!==t.qm_1||this.rm_1!==t.rm_1||this.sm_1!==t.sm_1||!this.tm_1.equals(t.tm_1)||this.um_1!==t.um_1)}},Di=class a{constructor(t,n,i,e,r,o){this.jk_1=t,this.kk_1=n,this.lk_1=i,this.mk_1=e,this.nk_1=r,this.ok_1=o}nm(){var t=Sr(this.lk_1);return t==null?this.kk_1:t}rn(t){for(var n=this.ok_1,i=E.i1(),e=n.d1();e.e1();){var r=e.f1();r.qn()&&(t?r.mn():r.nn())&&i.t(r)}var o=i,s;t:{for(var c=o.d1();c.e1();){var u=c.f1();if(u.pn()&&u.on()){s=u;break t}}s=null}var _=s,f;if(_==null){var v;t:{for(var p=o.d1();p.e1();){var h=p.f1();if(h.pn()){v=h;break t}}v=null}f=v}else f=_;var z=f;return z==null?Sr(o):z}om(t,n){return t=t===l?!1:t,n===l?this.rn(t):n.rn.call(this,t)}toString(){return"Issuer(id="+this.jk_1+", name="+this.kk_1+", brands="+w(this.lk_1)+", androidPackage="+this.mk_1+", domains="+w(this.nk_1)+", lines="+w(this.ok_1)+")"}hashCode(){var t=D(this.jk_1);return t=m(t,31)+D(this.kk_1)|0,t=m(t,31)+K(this.lk_1)|0,t=m(t,31)+(this.mk_1==null?0:D(this.mk_1))|0,t=m(t,31)+K(this.nk_1)|0,t=m(t,31)+K(this.ok_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.jk_1!==t.jk_1||this.kk_1!==t.kk_1||!T(this.lk_1,t.lk_1)||this.mk_1!=t.mk_1||!T(this.nk_1,t.nk_1)||!T(this.ok_1,t.ok_1))}},Xr=class a{constructor(t,n){this.sn_1=t,this.tn_1=n}toString(){return"NumberHit(issuer="+this.sn_1.toString()+", line="+this.tn_1.toString()+")"}hashCode(){var t=this.sn_1.hashCode();return t=m(t,31)+this.tn_1.hashCode()|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!this.sn_1.equals(t.sn_1)||!this.tn_1.equals(t.tn_1))}},Qr=class a{constructor(t,n,i,e,r){this.un_1=t,this.vn_1=n,this.wn_1=i,this.xn_1=e,this.yn_1=r}toString(){return"Row(id="+this.un_1+", name="+this.vn_1+", brands="+w(this.wn_1)+", pkg="+this.xn_1+", domains="+w(this.yn_1)+")"}hashCode(){var t=D(this.un_1);return t=m(t,31)+D(this.vn_1)|0,t=m(t,31)+K(this.wn_1)|0,t=m(t,31)+(this.xn_1==null?0:D(this.xn_1))|0,t=m(t,31)+K(this.yn_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.un_1!==t.un_1||this.vn_1!==t.vn_1||!T(this.wn_1,t.wn_1)||this.xn_1!=t.xn_1||!T(this.yn_1,t.yn_1))}},Zr=class{constructor(){jl=this,this.fo_1=va(["banca","banco","credit","credito","hello","carta","cassa","ing"]),this.go_1=2e4}io(t){var n=this.ho(t);return R.sa("[^a-z0-9]").ya(n,"")}ho(t){var n=W_().jo(t),i=R.sa("\\p{M}+").ya(n,"").toLowerCase(),e=Fr(Fr(Fr(i,8217,39),96,39),8216,39),r=R.sa("[\\u200B-\\u200D\\uFEFF]").ya(e,""),o=R.sa("\\s+").ya(r," ");return w(ra(yt(o)?o:S()))}ko(t,n){var i=E.i1(),e=it.q5(),r=0,o=jr(t).d1();t:for(;o.e1();){var s=o.f1();if(da(s)||j(s,"#"))continue t;if(r=r+1|0,!(r<=2e4)){var c="Troppe righe nell'archivio";throw k.o(w(c))}var u=Xa(s,It([9]));switch(u.h1(0)){case"I":if(!(u.j1()>=6)){var _="Riga istituto non valida: "+s;throw k.o(w(_))}for(var f=u.h1(1),v=u.h1(2),p=Xa(u.h1(3),It([59])),h=E.i1(),z=p.d1();z.e1();){var I=z.f1();da(I)||h.t(I)}var y=h,q=u.h1(4),F;da(q)?F=null:F=q;for(var L=F,Z=Xa(u.h1(5),It([59])),ut=E.i1(),H=Z.d1();H.e1();){var X=H.f1();da(X)||ut.t(X)}i.t(new Qr(f,v,y,L,ut));break;case"N":if(!(u.j1()>=8)){var ot="Riga numero non valida: "+s;throw k.o(w(ot))}if(!R.sa("\\+\\d{6,15}").ta(u.h1(3))){var Ct="Numero non E.164: "+u.h1(3);throw k.o(w(Ct))}var G;switch(u.h1(6)){case"E":G=wp();break;case"U":G=Np();break;case"N":G=zp();break;default:throw k.o("Direzione sconosciuta: "+s)}var pt=G,tt=u.h1(1),_t=e.d2(tt),at;if(_t==null){var wt=E.i1();e.x4(tt,wt),at=wt}else at=_t;at.t(new Wr(u.h1(2),u.h1(3),u.h1(4),u.h1(5),pt,u.h1(7)));break;default:throw k.o("Tipo di riga sconosciuto: "+s)}}for(var Nt=E.s(st(i,10)),zt=i.d1();zt.e1();){var Lt=zt.f1(),Ft=Lt.un_1;Nt.t(Ft)}var qt=Ri(Nt),ht=e.e2(),et;t:{var nt;if(g(ht,N)?nt=ht.g1():nt=!1,nt){et=!0;break t}for(var Bt=ht.d1();Bt.e1();){var ft=Bt.f1();if(!qt.y1(ft)){et=!1;break t}}et=!0}if(!et){var Et="Numero riferito a un istituto assente";throw k.o(w(Et))}for(var Vt=E.s(st(i,10)),ka=i.d1();ka.e1();){var sa=ka.f1(),ha=sa.un_1;Vt.t(ha)}if(Ri(Vt).j1()!==i.j1()){var Aa="Istituto ripetuto";throw k.o(w(Aa))}var ma;t:{var Ia;if(g(i,N)?Ia=i.g1():Ia=!1,Ia){ma=!0;break t}for(var ga=i.d1();ga.e1();){var Va=ga.f1();if(j(Va.un_1,"X_")){ma=!1;break t}}ma=!0}if(!ma){var An="Gli id che iniziano con X_ sono riservati alle altre app";throw k.o(w(An))}var ni=n.ln(),Ja;t:{var _n;if(g(ni,N)?_n=ni.g1():_n=!1,_n){Ja=!0;break t}for(var In=ni.d1();In.e1();){var ii=In.f1(),ja;a:{var fn;if(g(i,N)?fn=i.g1():fn=!1,fn){ja=!1;break a}for(var ei=i.d1();ei.e1();){var Ua=ei.f1();if(Ua.xn_1===ii){ja=!0;break a}}ja=!1}if(ja){Ja=!1;break t}}Ja=!0}if(!Ja){var ri="Pacchetto sia in archivio sia tra le altre app";throw k.o(w(ri))}for(var Cn=E.s(st(i,10)),Bn=i.d1();Bn.e1();){var ba=Bn.f1(),Sn=e.d2(ba.un_1),ie=Sn==null?dt():Sn,Yo=new Di(ba.un_1,ba.vn_1,ba.wn_1,ba.xn_1,ba.yn_1,ie);Cn.t(Yo)}return new Vr(Cn,n)}dn(){var t=s0().fn().d2("registro.tsv"),n;if(t==null)throw Ta.w2("registro.tsv mancante");return n=t,this.ko(n,Mo().dn())}},Vr=class{constructor(t,n){Ma(),n=n===l?Mo().zm_1:n,this.zn_1=t,this.ao_1=n;for(var i=this,e=this.zn_1,r=Ya(st(e,10),16),o=ta.z8(r),s=e.d1();s.e1();){var c=s.f1(),u=c.jk_1;o.x4(u,c)}i.bo_1=o;for(var _=this,f=this.zn_1,v=E.i1(),p=f.d1();p.e1();){var h=p.f1(),z=h.mk_1;z==null||da(z)||v.t(h)}for(var I=Ya(st(v,10),16),y=ta.z8(I),q=v.d1();q.e1();){var F=q.f1(),L=ia(F.mk_1);y.x4(L,F)}for(var Z=y,ut=this.ao_1.in_1,H=E.i1(),X=ut.f2().d1();X.e1();){var ot=X.f1(),Ct=ot.a2(),G=ot.b2(),pt=this.zn_1,tt;t:{for(var _t=pt.d1();_t.e1();){var at=_t.f1();if(at.jk_1===G){tt=at;break t}}tt=null}var wt=tt,Nt;wt==null?Nt=null:Nt=lt(Ct,wt);var zt=Nt;zt==null||H.t(zt)}_.co_1=A1(Z,H);for(var Lt=this,Ft=this.zn_1,qt=E.i1(),ht=Ft.d1();ht.e1();){for(var et=ht.f1(),nt=et.ok_1,Bt=E.s(st(nt,10)),ft=nt.d1();ft.e1();){var Et=ft.f1(),Vt=new Xr(et,Et);Bt.t(Vt)}var ka=Bt;xl(qt,ka)}for(var sa=ta.y8(),ha=qt.d1();ha.e1();){var Aa=ha.f1(),ma=Aa.tn_1.qm_1,Ia=sa.d2(ma),ga;if(Ia==null){var Va=E.i1();sa.x4(ma,Va),ga=Va}else ga=Ia;var An=ga;An.t(Aa)}Lt.do_1=sa,this.eo_1=it.q5()}lo(t){var n;if(t==null)n=dt();else{var i=this.do_1.d2(t);n=i==null?dt():i}return n}mo(t){var n=t.toLowerCase(),i=on(n,It([46])),e=this.zn_1,r;t:{for(var o=e.d1();o.e1();){var s=o.f1(),c=s.nk_1,u;a:{var _;if(g(c,N)?_=c.g1():_=!1,_){u=!1;break a}for(var f=c.d1();f.e1();){var v=f.f1();if(i===v||Lr(i,"."+v)){u=!0;break a}}u=!1}if(u){r=s;break t}}r=null}return r}no(t){for(var n=this.zn_1,i=E.i1(),e=n.d1();e.e1();){var r=e.f1(),o=gp(this,r),s;t:{var c;if(g(o,N)?c=o.g1():c=!1,c){s=!1;break t}for(var u=o.d1();u.e1();){var _=u.f1();if(_.ua(t)){s=!0;break t}}s=!1}s&&i.t(r)}return i}},Jr=class a{toString(){return"HangUp"}hashCode(){return 1172973219}equals(t){return this===t?!0:t instanceof a}},Ki=class a{constructor(t,n,i){this.wm_1=t,this.xm_1=n,this.ym_1=i}toString(){return"CallBackOfficial(issuerId="+this.wm_1+", e164="+this.xm_1+", label="+this.ym_1+")"}hashCode(){var t=D(this.wm_1);return t=m(t,31)+D(this.xm_1)|0,t=m(t,31)+D(this.ym_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.wm_1!==t.wm_1||this.xm_1!==t.xm_1||this.ym_1!==t.ym_1)}},Hi=class a{toString(){return"DoNothing"}hashCode(){return-617147124}equals(t){return this===t?!0:t instanceof a}},$r=class a{toString(){return"VerifyOldNumber"}hashCode(){return-1319571295}equals(t){return this===t?!0:t instanceof a}},O=class extends Ut{},Za=class a{constructor(t,n,i,e,r,o,s,c,u,_,f){s=s===l?!1:s,c=c===l?0:c,u=u===l?!1:u,_=_===l?0:_,f=f===l?null:f,this.ll_1=t,this.ml_1=n,this.nl_1=i,this.ol_1=e,this.pl_1=r,this.ql_1=o,this.rl_1=s,this.sl_1=c,this.tl_1=u,this.ul_1=_,this.vl_1=f}oo(t,n,i,e,r,o,s,c,u,_,f){return new a(t,n,i,e,r,o,s,c,u,_,f)}xl(t,n,i,e,r,o,s,c,u,_,f,v){return t=t===l?this.ll_1:t,n=n===l?this.ml_1:n,i=i===l?this.nl_1:i,e=e===l?this.ol_1:e,r=r===l?this.pl_1:r,o=o===l?this.ql_1:o,s=s===l?this.rl_1:s,c=c===l?this.sl_1:c,u=u===l?this.tl_1:u,_=_===l?this.ul_1:_,f=f===l?this.vl_1:f,v===l?this.oo(t,n,i,e,r,o,s,c,u,_,f):v.oo.call(this,t,n,i,e,r,o,s,c,u,_,f)}toString(){return"Alert(kind="+this.ll_1.toString()+", level="+this.ml_1.toString()+", title="+this.nl_1+", lines="+w(this.ol_1)+", action="+w(this.pl_1)+", actionLabel="+this.ql_1+", fullScreen="+this.rl_1+", pauseSeconds="+this.sl_1+", offerHangUp="+this.tl_1+", autoHangUpAfterSeconds="+this.ul_1+", issuerId="+this.vl_1+")"}hashCode(){var t=this.ll_1.hashCode();return t=m(t,31)+this.ml_1.hashCode()|0,t=m(t,31)+D(this.nl_1)|0,t=m(t,31)+K(this.ol_1)|0,t=m(t,31)+K(this.pl_1)|0,t=m(t,31)+D(this.ql_1)|0,t=m(t,31)+V(this.rl_1)|0,t=m(t,31)+this.sl_1|0,t=m(t,31)+V(this.tl_1)|0,t=m(t,31)+this.ul_1|0,t=m(t,31)+(this.vl_1==null?0:D(this.vl_1))|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!this.ll_1.equals(t.ll_1)||!this.ml_1.equals(t.ml_1)||this.nl_1!==t.nl_1||!T(this.ol_1,t.ol_1)||!T(this.pl_1,t.pl_1)||this.ql_1!==t.ql_1||this.rl_1!==t.rl_1||this.sl_1!==t.sl_1||this.tl_1!==t.tl_1||this.ul_1!==t.ul_1||this.vl_1!=t.vl_1)}},to=class{constructor(){Ul=this,this.po_1="Chi chiama pu\xF2 conoscere i tuoi dati veri. Non prova nulla.",this.qo_1="Hai salvato questo contatto da poco: i truffatori si fanno salvare in rubrica per sembrare conosciuti.",this.ro_1="Il numero di questo contatto \xE8 cambiato da poco. Chiamalo al numero di prima, o di persona, prima di fare qualsiasi cosa.",this.so_1="Questo contatto \xE8 in rubrica da poche settimane e ti ha chiamato pochissime volte.",this.to_1="Hai salvato questo numero in rubrica durante una chiamata sospetta: i truffatori si fanno salvare per sembrare conosciuti.",this.uo_1="Questo contatto ha il nome di una banca, ma il numero non \xE8 tra quelli ufficiali che conosco.",this.vo_1="Guardaspalle non ti telefona mai, non ti scrive e non ti chiede mai codici o soldi. Se qualcuno ti chiama a nome di Guardaspalle, \xE8 una truffa.",this.wo_1="Nessuna banca chiede codici, PIN o password al telefono.",this.xo_1="Il numero che vedi si pu\xF2 falsificare.",this.yo_1="Carabinieri e Polizia non chiedono mai bonifici, contanti o gioielli.",this.zo_1="Nessuna banca chiede codici al telefono, ti manda in filiale, al bancomat o a uno sportello di criptovalute, o passa a casa a ritirare carte e contanti.",this.ap_1="Guardaspalle non pu\xF2 fermare il pagamento: pu\xF2 aiutarti a chiederlo alla banca, subito.",this.bp_1=vt(["ufficiale","verificat","sicuro","sicura","autentic","affidabil","fidati","tranquill"]),this.cp_1=vt(["soldi recuperati","bonifico bloccato","pagamento bloccato","bonifico fermato","carta bloccata da zia giuly","carta bloccata da guardaspalle","carta bloccata da scudo","sei al sicuro","garantit"])}},ao=class{constructor(){Dl=this,this.le_1=new b(3e5,0),this.me_1=va([wh(),bh()]),this.ne_1=va(["com.google.android.apps.messaging","com.samsung.android.messaging","com.whatsapp","org.telegram.messenger"])}},no=class{constructor(t,n,i,e,r){Kl(),i=i===l?Kl().ne_1:i,e=e===l?new Jn:e,r=r===l?new $n:r,this.dp_1=t,this.ep_1=n,this.fp_1=i,this.gp_1=e,this.hp_1=r,this.ip_1=Wt.z6(),this.jp_1=it.q5()}},io=class{constructor(){Hl=this,this.kp_1=new b(864e5,0),this.lp_1=new b(-1702967296,0),this.mp_1=new b(-1702967296,0),this.np_1=new b(-838967296,0),this.op_1=new b(864e6,0),this.pp_1=3}},eo=class{constructor(t){eh(),this.qp_1=t;var n=this,i=new b(0,-2147483648);n.rp_1=xt(i,kt(2)),this.sp_1=it.q5();var e=this,r=new b(0,-2147483648);e.tp_1=xt(r,kt(2))}},Jn=class a{constructor(t,n,i,e,r,o,s,c,u,_,f,v,p,h,z){t=t===l?new b(15e3,0):t,n=n===l?new b(25e3,0):n,i=i===l?new b(5e4,0):i,e=e===l?0:e,r=r===l?6:r,o=o===l?3:o,s=s===l?new b(6e5,0):s,c=c===l?new b(100,0):c,u=u===l?new b(2e3,0):u,_=_===l?new b(36e5,0):_,f=f===l?new b(18e5,0):f,v=v===l?2:v,p=p===l?new b(18e5,0):p,h=h===l?new b(864e5,0):h,z=z===l?"Europe/Rome":z,this.up_1=t,this.vp_1=n,this.wp_1=i,this.xp_1=e,this.yp_1=r,this.zp_1=o,this.aq_1=s,this.bq_1=c,this.cq_1=u,this.dq_1=_,this.eq_1=f,this.fq_1=v,this.gq_1=p,this.hq_1=h,this.iq_1=z}toString(){return"RuleConfig(highPurchaseMinor="+this.up_1.toString()+", highWithdrawalMinor="+this.vp_1.toString()+", highTransferMinor="+this.wp_1.toString()+", nightStartHour="+this.xp_1+", nightEndHour="+this.yp_1+", burstCount="+this.zp_1+", burstWindowMillis="+this.aq_1.toString()+", probeMaxMinor="+this.bq_1.toString()+", probeFollowUpMinMinor="+this.cq_1.toString()+", probeWindowMillis="+this.dq_1.toString()+", declineWindowMillis="+this.eq_1.toString()+", seriesCount="+this.fq_1+", seriesWindowMillis="+this.gq_1.toString()+", topUpWindowMillis="+this.hq_1.toString()+", zone="+this.iq_1+")"}hashCode(){var t=this.up_1.hashCode();return t=m(t,31)+this.vp_1.hashCode()|0,t=m(t,31)+this.wp_1.hashCode()|0,t=m(t,31)+this.xp_1|0,t=m(t,31)+this.yp_1|0,t=m(t,31)+this.zp_1|0,t=m(t,31)+this.aq_1.hashCode()|0,t=m(t,31)+this.bq_1.hashCode()|0,t=m(t,31)+this.cq_1.hashCode()|0,t=m(t,31)+this.dq_1.hashCode()|0,t=m(t,31)+this.eq_1.hashCode()|0,t=m(t,31)+this.fq_1|0,t=m(t,31)+this.gq_1.hashCode()|0,t=m(t,31)+this.hq_1.hashCode()|0,t=m(t,31)+D(this.iq_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!W(this.up_1,t.up_1)||!W(this.vp_1,t.vp_1)||!W(this.wp_1,t.wp_1)||this.xp_1!==t.xp_1||this.yp_1!==t.yp_1||this.zp_1!==t.zp_1||!W(this.aq_1,t.aq_1)||!W(this.bq_1,t.bq_1)||!W(this.cq_1,t.cq_1)||!W(this.dq_1,t.dq_1)||!W(this.eq_1,t.eq_1)||this.fq_1!==t.fq_1||!W(this.gq_1,t.gq_1)||!W(this.hq_1,t.hq_1)||this.iq_1!==t.iq_1)}},gt=class extends Ut{constructor(t,n,i){super(t,n),this.lq_1=i}},$n=class{constructor(t){t=t===l?new b(864e5,0):t,this.mq_1=t,this.nq_1=E.i1()}},Ht=class extends Ut{constructor(t,n,i){super(t,n),this.qq_1=i}},ro=class{constructor(){Gl=this,this.rq_1=R.sa("(?<![a-z0-9])(?:banca|banco|bank|antifrode|anti frode|frodi|ufficio sicurezza|sicurezza (?:conti|conto|carte|carta)|servizio clienti|assistenza clienti|numero verde|carta di credito|bancomat|postepay|bancoposta|poste italiane|consulente (?:bancario|finanziario))(?![a-z0-9])")}},oo=class{constructor(t){Ph(),this.sq_1=t}},ti=class a{constructor(t,n,i,e,r,o){t=t===l?new b(9e4,0):t,n=n===l?new b(18e4,0):n,i=i===l?new b(9e5,0):i,e=e===l?new b(36e5,0):e,r=r===l?new b(36e5,0):r,o=o===l?new b(6e5,0):o,this.tq_1=t,this.uq_1=n,this.vq_1=i,this.wq_1=e,this.xq_1=r,this.yq_1=o}toString(){return"CorrelatorConfig(screenToCallMillis="+this.tq_1.toString()+", afterCallMillis="+this.uq_1.toString()+", chargeAfterCallMillis="+this.vq_1.toString()+", transferAfterCallMillis="+this.wq_1.toString()+", hopWindowMillis="+this.xq_1.toString()+", shareMillis="+this.yq_1.toString()+")"}hashCode(){var t=this.tq_1.hashCode();return t=m(t,31)+this.uq_1.hashCode()|0,t=m(t,31)+this.vq_1.hashCode()|0,t=m(t,31)+this.wq_1.hashCode()|0,t=m(t,31)+this.xq_1.hashCode()|0,t=m(t,31)+this.yq_1.hashCode()|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!W(this.tq_1,t.tq_1)||!W(this.uq_1,t.uq_1)||!W(this.vq_1,t.vq_1)||!W(this.wq_1,t.wq_1)||!W(this.xq_1,t.xq_1)||!W(this.yq_1,t.yq_1))}},so=class{constructor(){Yl=this,this.zq_1=new b(0,-1073741824),this.ar_1=new b(2e4,0)}},Gi=class{constructor(t){Th(),t=t===l?new ti:t,this.xi_1=t,this.yi_1=null,this.zi_1=new b(0,0),this.aj_1=new b(0,-1073741824),this.bj_1=null,this.cj_1=new b(0,-1073741824),this.dj_1=Wt.z6(),this.ej_1=Wt.z6(),this.fj_1=it.q5(),this.gj_1=new b(0,-1073741824),this.hj_1=null,this.ij_1=new b(0,-1073741824),this.jj_1=!1,this.kj_1=new b(0,-1073741824),this.lj_1=!1,this.mj_1=Rh()}},Yi=class a{constructor(t,n,i,e,r,o,s,c,u){t=t===l?!1:t,n=n===l?!1:n,i=i===l?!1:i,e=e===l?!1:e,r=r===l?!1:r,o=o===l?!1:o,s=s===l?!1:s,c=c===l?!1:c,u=u===l?!1:u,this.br_1=t,this.cr_1=n,this.dr_1=i,this.er_1=e,this.fr_1=r,this.gr_1=o,this.hr_1=s,this.ir_1=c,this.jr_1=u}toString(){return"Answers(transfers="+this.br_1+", codes="+this.cr_1+", appOrScreen="+this.dr_1+", cardData="+this.er_1+", handedOver="+this.fr_1+", accountStolen="+this.gr_1+", crypto="+this.hr_1+", documents="+this.ir_1+", phoneStolen="+this.jr_1+")"}hashCode(){var t=V(this.br_1);return t=m(t,31)+V(this.cr_1)|0,t=m(t,31)+V(this.dr_1)|0,t=m(t,31)+V(this.er_1)|0,t=m(t,31)+V(this.fr_1)|0,t=m(t,31)+V(this.gr_1)|0,t=m(t,31)+V(this.hr_1)|0,t=m(t,31)+V(this.ir_1)|0,t=m(t,31)+V(this.jr_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.br_1!==t.br_1||this.cr_1!==t.cr_1||this.dr_1!==t.dr_1||this.er_1!==t.er_1||this.fr_1!==t.fr_1||this.gr_1!==t.gr_1||this.hr_1!==t.hr_1||this.ir_1!==t.ir_1||this.jr_1!==t.jr_1)}},En=class extends Ut{constructor(t,n,i){super(t,n),this.mr_1=i}},M=class a{constructor(t,n,i){this.nr_1=t,this.or_1=n,this.pr_1=i}toString(){return"Step(id="+this.nr_1+", window="+this.or_1.toString()+", text="+this.pr_1+")"}hashCode(){var t=D(this.nr_1);return t=m(t,31)+this.or_1.hashCode()|0,t=m(t,31)+D(this.pr_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.nr_1!==t.nr_1||!this.or_1.equals(t.or_1)||this.pr_1!==t.pr_1)}},lo=class{constructor(){Wl=this,this.qr_1="9 dicembre 2026",this.rr_1="Informazioni generali, verificate il 9 dicembre 2026. Non sono un parere legale. Guardaspalle non pu\xF2 fermare un bonifico n\xE9 recuperare denaro: pu\xF2 farlo solo la banca.",this.sr_1="Guardaspalle non telefona mai e non chiede mai denaro. Chi si offre di recuperare i tuoi soldi a pagamento \xE8 un altro truffatore.",this.tr_1=vt(["Registro chiamate: numero mostrato, data, ora, durata. Non cancellarlo.","SMS, email, chat e link ricevuti, con la data visibile. Non riaprire i link.","Notifiche e codici ricevuti dalla banca: quali sono arrivati e quali no.","Se al momento del bonifico \xE8 comparso un avviso sul nome del beneficiario.","Lista movimenti con IBAN e nome dei beneficiari.","Nome delle app installate su richiesta, prima di disinstallarle.","Prima chiamata alla banca: ora, numero chiamato, operatore, numero di pratica.","Ricevute di PEC, raccomandate e moduli. Verbale di denuncia.","Il racconto dei fatti, scritto subito, in ordine di tempo."]);var t=this,n=`
Buongiorno, sono [nome e cognome], titolare del conto [ultime 4 cifre IBAN].
Sono vittima di una frode avvenuta oggi alle [ora].

Chiedo subito:
1. il blocco di internet banking, app e carte;
2. il blocco di ogni bonifico non ancora eseguito;
3. l'avvio del richiamo per frode di questi bonifici: [importo, ora, IBAN];
4. il numero di pratica e il suo nome.

Confermo che invier\xF2 la stessa richiesta per iscritto oggi stesso.
`;t.ur_1=w(ra(yt(n)?n:S()));var i=this,e=`
Oggetto: Frode del [data] \u2013 disconoscimento, richiesta di richiamo e di rimborso \u2013 conto [IBAN]

Io sottoscritto/a [nome, cognome, codice fiscale], titolare del conto [IBAN], comunico che il [data], tra le [ora] e le [ora], sono state eseguite le seguenti operazioni a seguito di una frode:

- [data, ora, importo, IBAN e nome del beneficiario, tipo: bonifico istantaneo/ordinario/carta]

Fatti in breve: [es. telefonata dal numero ... che appariva come quello della banca; richieste ricevute; codici comunicati o app installate, se \xE8 successo].

Ho segnalato il fatto per telefono il [data] alle [ora], pratica n. [...].

Chiedo:
1. il blocco degli strumenti di pagamento e delle credenziali;
2. l'immediato avvio del richiamo per frode presso la banca dei beneficiari;
3. per le operazioni che non ho autorizzato, il rimborso ai sensi degli artt. 10 e 11 del d.lgs. 11/2010, entro la giornata operativa successiva;
4. copia delle registrazioni relative all'autenticazione di ciascuna operazione (dispositivo, canale, fattori usati) e l'esito della verifica del beneficiario;
5. l'esito del richiamo, per iscritto.

Mi riservo di presentare reclamo e ricorso all'Arbitro Bancario Finanziario.
Allego: lista movimenti, screenshot, [copia della denuncia, se gi\xE0 presentata].

[luogo, data, firma, recapiti]
`;i.vr_1=w(ra(yt(e)?e:S()));var r=this,o=`
Oggetto: RECLAMO \u2013 operazioni di pagamento del [data] \u2013 conto [IBAN]

Con comunicazione del [data] ho contestato le operazioni elencate in allegato e ne ho chiesto il rimborso. La banca ha [rifiutato con lettera del ... / non ha risposto].

Contesto la decisione per questi motivi:
- [la banca non ha dimostrato che le operazioni sono state autenticate con autenticazione forte dal mio dispositivo];
- [la banca non ha indicato fatti che provino una mia colpa grave: l'uso delle credenziali non basta, art. 10 comma 2 d.lgs. 11/2010];
- [pi\xF9 bonifici istantanei ravvicinati, verso beneficiari nuovi, non sono stati sospesi n\xE9 segnalati];
- [la verifica del beneficiario non \xE8 stata eseguita o non mi \xE8 stata mostrata].

Chiedo il rimborso di euro [importo] e una risposta scritta entro 15 giorni lavorativi. In mancanza presenter\xF2 ricorso all'Arbitro Bancario Finanziario.

[luogo, data, firma, recapiti, allegati]
`;r.wr_1=w(ra(yt(o)?o:S()));var s=this,c=`
Il giorno [data] alle ore [ora] ho ricevuto una chiamata sul numero [mio numero] dal numero [numero mostrato], che corrisponde a [banca].
La persona si \xE8 presentata come [...] e mi ha detto che [...].
Mi ha chiesto di [...]. Io ho [...].
Tra le [ora] e le [ora] dal mio conto [IBAN] sono usciti questi importi: [data, ora, importo, IBAN e nome del beneficiario].
Ho avvisato la banca alle [ora] (pratica n. [...]).

Chiedo la punizione dei responsabili per i reati che saranno ravvisati, chiedo che siano adottati con urgenza i provvedimenti utili a bloccare le somme sui conti indicati, e chiedo di essere informato/a in caso di richiesta di archiviazione.

Allego: [elenco].
`;s.xr_1=w(ra(yt(c)?c:S())),this.yr_1=vt([lt("1. Telefonata alla banca (da leggere)",this.ur_1),lt("2. Conferma scritta: disconoscimento e richiamo",this.vr_1),lt("3. Reclamo formale",this.wr_1),lt("4. Traccia per la denuncia-querela",this.xr_1)]),this.zr_1=vt([lt("Il nome corrisponde","La banca non segnala nulla. Dice solo che il conto \xE8 intestato a quel nome, non che la persona sia onesta."),lt("Il nome corrisponde quasi","La banca ti mostra il nome vero dell'intestatario. Controlla che sia proprio chi vuoi pagare."),lt("Il nome non corrisponde","Fermati. Se chi \xE8 al telefono ti dice di andare avanti lo stesso, \xE8 una truffa. Se confermi puoi perdere il diritto al rimborso."),lt("Verifica non possibile","La banca non \xE8 riuscita a controllare. Trattalo come un \xABnon corrisponde\xBB: non pagare finch\xE9 non hai verificato da solo.")]),this.as_1=vt(["Nessuna banca chiede codici, PIN o password. Mai. Nemmeno per \xABbloccare una truffa\xBB.","Il numero che vedi sul telefono si pu\xF2 falsificare. Riattacca e richiama tu al numero sul retro della carta.","Nessuno ti chiede di spostare i soldi su un \xABconto sicuro\xBB: n\xE9 la banca, n\xE9 i Carabinieri, n\xE9 la Polizia."])}bs(t){var n=E.i1();return t.jr_1&&(n.t(new M("trova",Kt(),"Da un altro telefono o da un computer entra nel tuo account Google (o Samsung), apri \xABTrova il mio dispositivo\xBB e blocca il telefono rubato.")),n.t(new M("sim-blocco",Kt(),"Chiama l'operatore telefonico e fai bloccare la SIM: senza la SIM non arrivano pi\xF9 i codici a chi ha il telefono."))),t.fr_1&&n.t(new M("112",Kt(),"Chiama il 112. Non incontrare di nuovo nessuno e non consegnare altro.")),n.t(new M("chiudi",Kt(),"Chiudi la telefonata. Non rispondere se richiamano, nemmeno se compare il numero della banca.")),t.dr_1&&n.t(new M("aereo",Kt(),"Metti questo telefono in modalit\xE0 aereo e usa un altro telefono per i prossimi passi.")),n.t(new M("banca",Kt(),"Chiama la banca al numero dell'archivio o a quello sul retro della carta e di' la parola \xABfrode\xBB.")),n.t(new M("blocco",Kt(),"Chiedi il blocco di conto online, app e carte, e il blocco dei bonifici non ancora eseguiti.")),t.br_1&&n.t(new M("richiamo",Kt(),"Chiedi il richiamo per frode di ogni bonifico gi\xE0 partito, uno per uno.")),t.er_1&&n.t(new M("carta",Kt(),"Fai bloccare la carta e chiedi il disconoscimento degli addebiti che non riconosci.")),t.hr_1&&n.t(new M("basta",Kt(),"Non mandare altri soldi, nemmeno per \xABsbloccare\xBB o per \xABtasse\xBB: \xE8 la seconda parte della truffa.")),t.gr_1&&(n.t(new M("riprendi",Kt(),"Prova a riprendere l'account dalla pagina ufficiale dell'app, con \xABPassword dimenticata\xBB o \xABAccount compromesso\xBB. Cercala tu: non usare link ricevuti.")),n.t(new M("amici",Kt(),"Avvisa amici e parenti da un altro canale: chi ha il tuo account chieder\xE0 soldi o codici a nome tuo."))),n.t(new M("pratica",Kt(),"Fatti dare numero di pratica, nome dell'operatore e orario della chiamata.")),t.cr_1&&n.t(new M("altre",Kt(),"Se hai altri conti o carte, ripeti la chiamata per ogni banca.")),n.t(new M("scritto",Qa(),"Conferma per iscritto ci\xF2 che hai chiesto al telefono (PEC, area riservata o modulo della banca).")),n.t(new M("prove",Qa(),"Salva le prove con screenshot: registro chiamate, messaggi, notifiche della banca, lista movimenti.")),(t.cr_1||t.dr_1)&&n.t(new M("password",Qa(),"Da un dispositivo sicuro cambia le password di banca ed email e rimuovi i dispositivi che non riconosci.")),t.dr_1&&n.t(new M("disinstalla",Qa(),"Annota il nome delle app installate su richiesta, poi disinstallale. Controlla le altre app bancarie.")),t.gr_1&&n.t(new M("email",Qa(),"Cambia la password dell'email collegata all'account e attiva la verifica in due passaggi. Togli dispositivi, email e numeri che non sono tuoi.")),t.jr_1&&n.t(new M("account",Qa(),"Cambia la password dell'account Google e dell'email e togli il telefono rubato dall'elenco dei dispositivi collegati. Fallo anche per le app di pagamento.")),t.ir_1&&n.t(new M("doc-prove",Qa(),"Salva con uno screenshot il messaggio e il sito a cui hai mandato documenti o selfie. Non mandare altro.")),t.hr_1&&n.t(new M("tracce",Qa(),"Salva nome e indirizzo del sito, indirizzi dei portafogli, codici delle transazioni e tutta la conversazione.")),n.t(new M("fiducia",Qa(),"Avvisa una persona di fiducia: da soli e sotto pressione si sbaglia di pi\xF9.")),n.t(new M("denuncia",Dn(),"Presenta denuncia-querela a Polizia o Carabinieri, di persona."+(t.br_1?" Chiedi che venga richiesto con urgenza il blocco dei conti di arrivo.":""))),n.t(new M("copia",Dn(),"Manda copia della denuncia alla banca, citando il numero di pratica.")),t.ir_1&&(n.t(new M("doc-banca",Dn(),"Nella denuncia scrivi quali documenti hai mandato. Poi chiedi alla tua banca se risultano conti, carte o prestiti nuovi a tuo nome.")),n.t(new M("doc-identita",Dn(),"Entra tu dal sito del gestore della tua identit\xE0 digitale (SPID) e guarda se ci sono accessi o identit\xE0 che non riconosci."))),t.jr_1&&n.t(new M("imei",Dn(),"Porta la denuncia all'operatore telefonico e chiedi il blocco del telefono rubato (codice IMEI).")),n.t(new M("sim",Dn(),"Se il telefono ha perso la linea senza motivo, chiama l'operatore telefonico: pu\xF2 essere una SIM sostituita.")),t.ir_1&&n.t(new M("doc-prestiti",G1(),"Nelle settimane dopo controlla se a tuo nome compaiono finanziamenti non chiesti: puoi chiedere i tuoi dati alla Centrale dei Rischi della Banca d'Italia e alle societ\xE0 di informazioni creditizie.")),n.t(new M("reclamo",G1(),"Se la banca rifiuta o non risponde, invia un reclamo scritto e poi valuta il ricorso all'Arbitro Bancario Finanziario.")),n}},co=class{constructor(){Xl=this;var t=this;t.en_1=pl(Lh)}fn(){var t=this.en_1,n=wi;return vl("testi",1,n,Fh(),null),t.b2()}},uo=class{constructor(){Ql=this,this.ci_1=3,this.di_1=new b(216e5,0),this.ei_1=new b(864e5,0),this.fi_1=0,this.gi_1=300,this.hi_1=300,this.ii_1=100,this.ji_1=400,this.ki_1=4,this.li_1=120,this.mi_1=4,this.ni_1=2,this.oi_1=6,this.pi_1=40,this.qi_1=90,this.ri_1=40,this.si_1=170,this.ti_1=3;for(var t=this,n=Pi(Pi(U1().bp_1,U1().cp_1),vt(["nessun pericolo","nessun rischio","tutto a posto","va tutto bene","tutto ok","tutto regolare","niente da temere","puoi procedere","procedi pure","puoi continuare","continua pure","puoi pagare","paga pure","puoi stare","non preoccupar","fidar","falso allarme","ignora","disinstalla","disattiva","spegni"])),i=Ma(),e=E.s(st(n,10)),r=n.d1();r.e1();){var o=r.f1(),s=i.ho(o);e.t(s)}t.ui_1=e,this.vi_1=R.sa("\\d{3,}|https?:|www\\.|@|\\b[a-z0-9-]+\\.(it|com|net|org|eu|info|app|io|me|ly|xyz|top|site|online)\\b")}wi(t,n){return t.equals(xn())&&n}},Wi=class extends Ut{},_o=class{constructor(){Zl=this,this.pk_1=new fo(Wa(),dt(),dt(),Wa()),this.qk_1=R.sa("@?[a-zA-Z0-9_.-]{2,48}"),this.rk_1=R.sa("[a-z][a-z0-9-]{1,23}"),this.sk_1=R.sa("[A-Za-z][A-Za-z0-9_]*(\\.[A-Za-z0-9_]+)+"),this.tk_1=va(["finanza","controllo"]),this.uk_1=R.sa("(app|notifica|frase):(.+)|codice")}cs(t,n){for(var i=0;;){var e=Fn(t,n,i);if(e<0)return!1;var r=e===0||!hl(Q(t,e-1|0)),o=e+n.length|0,s=o===t.length||!hl(Q(t,o));if(r&&s)return!0;i=e+1|0}}},fo=class{constructor(t,n,i,e,r){Iu(),r=r===l?Wa():r,this.dk_1=t,this.ek_1=n,this.fk_1=i,this.gk_1=e,this.hk_1=r}el(t){if(this.ek_1.g1()||da(t))return dt();for(var n=Ma().ho(t),i=oa().mh(t),e=this.ek_1,r=E.i1(),o=e.d1();o.e1();){var s=o.f1(),c=!i.zg_1.g1(),u=!i.ah_1.g1();s.ds(n,c,u)&&r.t(s)}return r}ik(t){return this.gk_1.d2("@"+t)}},vo=class{constructor(){this.es_1=60}},Xi=class{constructor(){this.fs_1=E.i1(),this.gs_1=it.q5(),this.hs_1=E.i1(),this.is_1=it.q5()}},po=class{constructor(){Vl=this,this.zl_1=zn(this,"cucciol\\w+|barboncin\\w+|chihuahua|maltes\\w+|bulldog|bouledogue|pomerania|volpin\\w+|\\bspitz\\b|bassott\\w+|gattin\\w+|pedigree|microchip|\\bvendo\\b|\\bvendesi\\b|\\bannuncio\\b|\\bvenditore\\b|\\d ?(?:\u20AC|euro)\\b"),this.am_1=zn(this,"\\bteacup\\b|\\btea cup\\b|\\btoy\\b|\\bnano\\b|\\bnani\\b|tascabil\\w+|\\bmicro\\b"),this.bm_1=zn(this,"consegn\\w+ a domicilio|\\bconsegno\\b|spedi\\w+ in tutta (?:italia|europa)|\\bspedisco\\b|\\bcorriere\\b|trasportino"),this.cm_1=zn(this,"whatsapp|whats app|telegram"),this.dm_1=zn(this,"regalo di natale|per natale|ultim[oi] (?:cucciol\\w+|rimast\\w+|disponibil\\w+|pezz\\w+)|affrettatevi|solo per oggi|occasione unica"),this.em_1=zn(this,"\\bcaparra\\b|\\bacconto\\b|\\banticipo\\b|\\bin anticipo\\b"),this.fm_1=zn(this,"nessuna recensione|senza recensioni|0 recensioni|utente da (?:oggi|ieri|pochi giorni)|nuovo utente")}gm(t){var n=oa().mh(t),i=n.yg_1;if(!this.zl_1.ua(i)&&!this.zl_1.ua(Ma().ho(t)))return dt();var e=E.i1();this.em_1.ua(i)&&e.t("parla di caparra o soldi in anticipo");var r;return this.cm_1.ua(i)?r=!n.ah_1.g1():r=!1,r&&e.t("porta fuori dal sito, su un numero o una chat"),this.bm_1.ua(i)&&e.t("promette la consegna a casa senza incontrarsi"),this.am_1.ua(i)&&e.t("usa parole da vetrina come \xABteacup\xBB o \xABtoy\xBB"),this.dm_1.ua(i)&&e.t("spinge a decidere in fretta"),this.fm_1.ua(i)&&e.t("venditore nuovo o senza recensioni"),e}},ho=class{cn(t){var n=0,i=it.q5(),e=jr(t).d1();t:for(;e.e1();){var r=e.f1();if(da(r))continue t;if(j(r,"#bias	")){n=bl(P1(r,9));continue t}if(j(r,"#"))continue t;var o=Ur(r,9),s=Zt(r,0,o),c=bl(rn(r,o+1|0));i.x4(s,c)}return new mo(n,i)}dn(){var t=s0().fn().d2("modello.tsv"),n;return t==null?n=null:n=l0.cn(t),n}},mo=class{constructor(t,n){this.js_1=t,this.ks_1=n}ls(t){for(var n=this.js_1,i=Wh().ps(t).d1();i.e1();){var e=i.f1(),r=n,o=this.ks_1.d2(e);n=r+(o==null?0:o)}var s=-n;return 1/(1+Math.exp(s))}},go=class{constructor(){Jl=this,this.ms_1=R.ra("(?:\u20AC|eur(?:o)?\\b)\\s?\\d[\\d.,]*|\\d[\\d.,]*\\s?(?:\u20AC|eur(?:o)?\\b)",en()),this.ns_1=R.sa("\\d+(?:[.,:/]\\d+)*"),this.os_1=R.sa("[a-z]+|x[a-z]+x")}ps(t){var n=oa().mh(this.ms_1.ya(t," ximportox ")),i=n.yg_1,e=i;i=this.ns_1.za(e,Hh);var r=this.os_1.xa(Ma().ho(i)),o=qr(r,Gh),s=ll(yc(o,Yh)),c=Xt.n1(),u=0,_=s.j1()-1|0;if(u<=_)do{var f=u;u=u+1|0,c.t(s.h1(f)),(f+1|0)<s.j1()&&c.t(s.h1(f)+"_"+s.h1(f+1|0))}while(u<=_);var v=n.ah_1,p;t:{var h;if(g(v,N)?h=v.g1():h=!1,h){p=!1;break t}for(var z=v.d1();z.e1();){var I=z.f1();if(I.ss_1){p=!0;break t}}p=!1}return p&&c.t("xpremiumx"),c}},bo=class a{constructor(t,n,i){this.nh_1=t,this.oh_1=n,this.ph_1=i}toString(){return"Link(raw="+this.nh_1+", host="+this.oh_1+", explicit="+this.ph_1+")"}hashCode(){var t=D(this.nh_1);return t=m(t,31)+D(this.oh_1)|0,t=m(t,31)+V(this.ph_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.nh_1!==t.nh_1||this.oh_1!==t.oh_1||this.ph_1!==t.ph_1)}},Qi=class a{constructor(t,n,i){this.qs_1=t,this.rs_1=n,this.ss_1=i}toString(){return"Phone(raw="+this.qs_1+", e164="+this.rs_1+", premium="+this.ss_1+")"}hashCode(){var t=D(this.qs_1);return t=m(t,31)+D(this.rs_1)|0,t=m(t,31)+V(this.ss_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.qs_1!==t.qs_1||this.rs_1!==t.rs_1||this.ss_1!==t.ss_1)}},wo=class a{constructor(t,n,i,e){this.yg_1=t,this.zg_1=n,this.ah_1=i,this.bh_1=e}toString(){return"Extracted(plain="+this.yg_1+", links="+w(this.zg_1)+", phones="+w(this.ah_1)+", hasSecretCode="+this.bh_1+")"}hashCode(){var t=D(this.yg_1);return t=m(t,31)+K(this.zg_1)|0,t=m(t,31)+K(this.ah_1)|0,t=m(t,31)+V(this.bh_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.yg_1!==t.yg_1||!T(this.zg_1,t.zg_1)||!T(this.ah_1,t.ah_1)||this.bh_1!==t.bh_1)}},No=class{constructor(){$l=this,this.ch_1="it|com|net|org|info|eu|ly|link|app|xyz|top|io|site|online|shop|club|click|live|ru|cn|biz|page|dev|gl|vip|icu|buzz|cfd|sbs",this.dh_1=R.ra(`\\b(?:https?://|www\\.)[^\\s<>"']+|(?<![@\\w.])[a-z0-9][a-z0-9-]*(?:\\.[a-z0-9-]+)*\\.(?:it|com|net|org|info|eu|ly|link|app|xyz|top|io|site|online|shop|club|click|live|ru|cn|biz|page|dev|gl|vip|icu|buzz|cfd|sbs)\\b(?:/[^\\s<>"']*)?`,en()),this.eh_1=va(["bit.ly","tinyurl.com","t.co","goo.gl","is.gd","cutt.ly","rebrand.ly","ow.ly","shorturl.at","t.ly","rb.gy","tiny.cc","buff.ly","lnkd.in","s.id","urlz.fr","v.gd"]),this.fh_1=R.ra("(?<![\\p{L}\\d,.*/:\u20AC$])(?:\\+|00)?\\d(?:[ .]?\\d){5,14}(?![\\d]|[,.:/]\\d|\\s?(?:eur|euro|\u20AC)\\b)",en()),this.gh_1=R.ra("\\b(?:codice|code|otp|pin|password|token)\\b",en()),this.hh_1=R.ra("(?:\\bp\\.? ?iva|\\bpartita iva|\\bc\\.? ?f\\.?|\\bcod(?:ice)?\\.? fiscale|\\brea|\\bcap|\\biban)(?: n\\.?| nr\\.?| numero)?[ :.#-]*$",en()),this.ih_1=R.ra("chiam|contatt|telefon|numero|richiam|\\d",en()),this.jh_1=R.sa("\\botp\\b|\\b(?:codice|pin|password|token)\\b(?! (?:di |del |della )?(?:ritiro|consegna|sconto|promo\\w*|fiscale|cliente|ordine|prenotazione|pratica|spedizione|tracking|avviamento|postale|iban|riferimento))|\\b(?:your|verification|security|login|sign-?in|access|confirmation|one-time|one time|auth\\w*|whatsapp|google|apple|facebook|instagram|telegram) code\\b|\\bcode(?: is\\b| ?:)"),this.kh_1=R.sa("non comunicarl|non condivider|non rivelarl|non fornirl|do not share"),this.lh_1=R.sa("(?<![\\p{L}\\d.,*x\u2022\xB7/:+\u20AC-])(?!(?:19|20)\\d\\d\\b)\\d{4,8}(?![\\d]|[.,/:]\\d|\\s?(?:eur|euro|\u20AC|giorni|minuti|ore|persone|giga|gb|mb)\\b)")}mh(t){var n=R.sa("\\s+").ya(t," "),i=w(ra(yt(n)?n:S())),e=E.i1(),r={_v:this.dh_1.za(i,Qh(e))},o=E.i1(),s=r._v;r._v=this.fh_1.za(s,Zh(r,o));var c=Ma().ho(r._v),u=this.lh_1.xa(c),_=ll(qr(u,Vh)),f;_.g1()?f=!1:f=X1(c,_,this.jh_1,40)||X1(c,_,this.kh_1,120);for(var v=f,p=Wt.z6(),h=E.i1(),z=o.d1();z.e1();){var I=z.f1(),y=I.rs_1;p.t(y)&&h.t(I)}return new wo(c,e,h,v)}vs(t){return this.eh_1.y1(Nn(t,"www."))}ws(t){return R.sa("\\d{1,3}(?:\\.\\d{1,3}){3}").ta(t)}ts(t){var n=t.toLowerCase();return n=Sl(n,"://",n),n=Ea(Ea(Ea(n,47),63),35),n=Ea(T1(n,64),58),an(n,46)?on(n,It([46])):""}us(t){var n=w(ra(yt(t)?t:S())),i=Qt.b1(),e=0,r=P(n);if(e<r)do{var o=e;e=e+1|0;var s=Pt(n,o);Or(s)&&i.n8(s)}while(e<r);var c=i.toString(),u=j(n,"+")||j(n,"00"),_=this.xs(n),f;if(_==null)return null;f=_;var v=f;if(u){var p,h=c.length;return 8<=h&&h<=15?p=new Qi(n,v,this.ys(v)):p=null,p}var z;if(j(c,"3")){var I=c.length;z=9<=I?I<=10:!1}else if(j(c,"0")){var y=c.length;z=6<=y?y<=11:!1}else if(j(c,"80")){var q=c.length;z=9<=q?q<=10:!1}else if(j(c,"89")){var F=c.length;z=6<=F?F<=10:!1}else if(j(c,"199")||j(c,"178")||j(c,"166")||j(c,"144")){var L=c.length;z=9<=L?L<=10:!1}else z=!1;var Z=z;return Z?new Qi(n,v,this.ys(v)):null}xs(t){var n;t==null?n=null:n=w(ra(yt(t)?t:S()));var i=n,e;if(i==null)return null;e=i;var r=e,o=Qt.b1(),s=0,c=P(r);if(s<c)do{var u=s;s=s+1|0;var _=Pt(r,u);Or(_)&&o.n8(_)}while(s<c);var f=o.toString();return f.length<3?null:j(r,"+")?"+"+f:j(f,"00")&&f.length>6?"+"+rn(f,2):"+39"+f}ys(t){if(!j(t,"+39"))return!1;var n=rn(t,3);return R.sa("89[2-9]\\d*").ta(n)||j(n,"199")||j(n,"166")||j(n,"144")||j(n,"178")}},Xn=class extends Ut{},Qn=class a{constructor(t,n,i){i=i===l?null:i,this.km_1=t,this.lm_1=n,this.mm_1=i}toString(){return"SiteFinding(reason="+this.km_1.toString()+", host="+this.lm_1+", issuer="+na(this.mm_1)+")"}hashCode(){var t=this.km_1.hashCode();return t=m(t,31)+D(this.lm_1)|0,t=m(t,31)+(this.mm_1==null?0:this.mm_1.hashCode())|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!this.km_1.equals(t.km_1)||this.lm_1!==t.lm_1||!T(this.mm_1,t.mm_1))}},zo=class{constructor(){t0=this,this.zs_1=4e3,this.at_1=R.sa("[a-z0-9]([a-z0-9.-]*[a-z0-9])?")}},Eo=class{constructor(t,n){Z1(),this.hm_1=t,this.im_1=n}jm(t){var n=w(ra(yt(t)?t:S()));if(n.length>4e3)return null;var i=n.toLowerCase();if(!j(i,"http://")&&!j(i,"https://"))return null;var e=Ea(Ea(Ea(Ea(Sl(n,"://"),47),63),35),92),r=oa().ts(n),o,s;if(P(r)===0?s=!0:s=r.length>253,s?o=!0:o=!Z1().at_1.ta(r),o)return null;var c=Ea(R1(e,64,""),58);if(an(c,46)&&!an(c,32))return new Qn(tm(),r);if(this.hm_1.bt(r))return null;var u=this.im_1(),_;if(u.g1())_=!1;else{var f=Jh(this,r),v;t:{var p;if(g(f,N)?p=f.g1():p=!1,p){v=!1;break t}for(var h=f.d1();h.e1();){var z=h.f1();if(u.y1(lu().bi(z))){v=!0;break t}}v=!1}_=v}if(_)return new Qn($h(),r);var I=this.hm_1.ct(r);return I!=null?new Qn(am(),r,I):null}},Zn=class extends Ut{},C=class extends Ut{constructor(t,n,i,e){super(t,n),this.ft_1=i,this.gt_1=e}},bt=class extends Ut{},xo=class a{constructor(t,n,i){n=n===l?null:n,i=i===l?null:i,this.ht_1=t,this.it_1=n,this.jt_1=i}toString(){return"Message(text="+this.ht_1+", sender="+this.it_1+", senderIsPhoneNumber="+this.jt_1+")"}hashCode(){var t=D(this.ht_1);return t=m(t,31)+(this.it_1==null?0:D(this.it_1))|0,t=m(t,31)+(this.jt_1==null?0:V(this.jt_1))|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||this.ht_1!==t.ht_1||this.it_1!=t.it_1||this.jt_1!=t.jt_1)}},ko=class{constructor(t){this.kt_1=t}yb(t,n){return this.kt_1(t,n)}compare(t,n){return this.yb(t,n)}q2(){return this.kt_1}equals(t){var n;if(t!=null&&g(t,Pa)){var i;t!=null&&g(t,qa)?i=T(this.q2(),t.q2()):i=!1,n=i}else n=!1;return n}hashCode(){return K(this.q2())}},Ao=class a{constructor(t,n,i,e,r,o,s,c,u){this.pg_1=t,this.qg_1=n,this.rg_1=i,this.sg_1=e,this.tg_1=r,this.ug_1=o,this.vg_1=s,this.wg_1=c,this.xg_1=u}wl(){for(var t=this.rg_1,n=nm,i=new ko(n),e=ol(t,i),r=E.s(st(e,10)),o=e.d1();o.e1();){var s=o.f1(),c=s.gt_1;r.t(c)}return r}lt(t,n,i,e,r,o,s,c,u){return new a(t,n,i,e,r,o,s,c,u)}cl(t,n,i,e,r,o,s,c,u,_){return t=t===l?this.pg_1:t,n=n===l?this.qg_1:n,i=i===l?this.rg_1:i,e=e===l?this.sg_1:e,r=r===l?this.tg_1:r,o=o===l?this.ug_1:o,s=s===l?this.vg_1:s,c=c===l?this.wg_1:c,u=u===l?this.xg_1:u,_===l?this.lt(t,n,i,e,r,o,s,c,u):_.lt.call(this,t,n,i,e,r,o,s,c,u)}toString(){return"Verdict(level="+this.pg_1.toString()+", category="+na(this.qg_1)+", signals="+w(this.rg_1)+", score="+this.sg_1+", phones="+w(this.tg_1)+", brands="+w(this.ug_1)+", hasSecretCode="+this.vg_1+", modelScore="+this.wg_1+", financialContext="+this.xg_1+")"}hashCode(){var t=this.pg_1.hashCode();return t=m(t,31)+(this.qg_1==null?0:this.qg_1.hashCode())|0,t=m(t,31)+K(this.rg_1)|0,t=m(t,31)+this.sg_1|0,t=m(t,31)+K(this.tg_1)|0,t=m(t,31)+K(this.ug_1)|0,t=m(t,31)+V(this.vg_1)|0,t=m(t,31)+(this.wg_1==null?0:cl(this.wg_1))|0,t=m(t,31)+V(this.xg_1)|0,t}equals(t){return this===t?!0:!(!(t instanceof a)||!this.pg_1.equals(t.pg_1)||!T(this.qg_1,t.qg_1)||!T(this.rg_1,t.rg_1)||this.sg_1!==t.sg_1||!T(this.tg_1,t.tg_1)||!T(this.ug_1,t.ug_1)||this.vg_1!==t.vg_1||!T(this.wg_1,t.wg_1)||this.xg_1!==t.xg_1)}},Io=class{constructor(){a0=this,this.mt_1=this.zv("\\b(?:banca|bancari[oa]|conto|carta|carte|bancomat|nexi|postepay|paypal|visa|mastercard|american express|amex|iban|bonific\\w+|home banking|internet banking|addebit\\w+|antifrode|psd2|credito|prepagat\\w+)\\b"),this.nt_1=this.zv("\\b(?:tari|ta\\.ri|asl|cup|inps|inail|agenzia (?:delle )?entrate|comune|servizio sanitario|autostrade|telepass|enel|pagopa|spid|tribut\\w+|equitalia|riscossione|motorizzazione|questura|tribunale)\\b"),this.ot_1=this.zv("\\b(?:truffatori|frodatori|malintenzionati|criminali informatici)\\b|tentativ\\w+ di (?:truffa|frode)|\\b(?:proteggi\\w*|difend\\w+) .{0,25}\\b(?:truff\\w+|frod\\w+)"),this.pt_1=vt([this.zv("\\bnon (?:le |ti |vi |ci )?(?:chieder\\w*|domander\\w*|telefoner\\w*|invier\\w*) mai\\b"),this.zv("\\bnessun (?:operatore|dipendente|consulente|addetto)\\b.{0,60}\\bmai\\b"),this.zv("\\bnon (?:comunic\\w+|fornisc\\w+|fornir\\w+|condivid\\w+|dia|dare|riveli|rivelare) mai\\b"),this.zv("\\bmai (?:a nessuno|al telefono|per telefono)\\b")]),this.qt_1=va([Zi(),qo(),kn(),Ji(),Oo(),Vn(),ln(),te(),ne(),Go(),Lo(),$i(),ai(),To(),Fi()]),this.rt_1=va([Vi(),Yn(),Li(),Gn()]),this.st_1=va([cn(),Li(),n0(),yo()]),this.tt_1=va([Zi(),qo(),Vi(),$i(),kn(),Ji(),Oo(),Ro(),te(),Ho(),v0(),d0(),h0(),ai(),To(),p0(),Ko(),Do(),Uo(),m0(),ae(),ne(),Lo()]),this.ut_1=R.sa("\\*{1,2}(?:21|61|62|67|002|004|401)\\*\\s?\\+?\\d{6,}"),this.vt_1=va(["play.google.com","apps.apple.com","galaxystore.samsung.com","galaxy.store","appgallery.huawei.com","amazon.it","amazon.com"]),this.wt_1=R.ra("\\.(?:apk|xapk|apkm)(?:$|[?#&/])",en()),this.xt_1=this.zv("(?:origini|fonti|sorgenti|app) sconosciut\\w+|consent\\w+ l.installazione|install\\w+ (?:da|di) (?:origini|fonti|questa origine)|(?:attiv\\w+|abilit\\w+|accend\\w+|consent\\w+) .{0,30}accessibilita|play protect|file apk|\\bl.apk\\b"),this.yt_1=this.zv("(?:aggiorn\\w+|nuova versione) .{0,40}\\b(?:app|applicazione)\\b|\\b(?:app|applicazione)\\b .{0,40}(?:non (?:e )?aggiornat\\w+|va aggiornat\\w+|da aggiornare|scadut\\w+|obsolet\\w+)"),this.zt_1=this.zv("(?:scaric\\w+|install\\w+) .{0,40}\\b(?:app|applicazione)\\b|\\b(?:app|applicazione)\\b .{0,25}(?:da scaricare|da installare|scaricabile)"),this.au_1=this.zv("obbligatori\\w+|necessari\\w+ per (?:continuare|accedere|usare)|per continuare a (?:usare|utilizzare)"),this.bu_1=va(["tim.it","vodafone.it","windtre.it","iliad.it","fastweb.it","ho-mobile.it","kenamobile.it","postemobile.it","verymobile.it","coopvoce.it"]),this.cu_1=this.zv("\\bclicca\\w*|\\bclick\\b|\\bal (?:seguente )?link\\b|\\bsegu\\w+ (?:il link|la procedura)|\\baccedi (?:qui|al link|subito|ora)\\b|\\bvisita:?|\\bqui:? ?x(?:link|dom)x|\\btramite (?:il|questo) link\\b|\\bapri (?:il|questo) link\\b"),this.du_1=this.zv("\\b(?:subito|urgen\\w+|immediat\\w+|tempestiv\\w+|entro (?:oggi|stasera|domani|\\d+ ?(?:ore|h|minuti))|ultimo avviso|ultimo sollecito|al piu presto|il prima possibile|senza indugio|ora stesso|(?:chiama\\w*|paga\\w*|verifica\\w*|clicca\\w*|agisci|contatta\\w*|rispondi|conferma\\w*) (?:ora|adesso)|prima che sia troppo tardi|non perdere tempo)\\b"),this.eu_1=this.zv("\\b(?:sanzion\\w+|sospension\\w+|verra sospes\\w+|sara sospes\\w+|fermo (?:amministrativo|del veicolo)|aggravament\\w+|disattivat\\w+|disattivazione (?:del|dello|della|dell.) ?(?:tuo |tua |suo |sua |vostro |vostra )?(?:conto|carta|account|profilo|utenza|linea|sim|servizio)|chiusura del (?:conto|profilo|account)|azione legale|vie legali|pignorament\\w+|costi aggiuntivi|\\bmora\\b|penale|denunci\\w+|scad\\w+ oggi|verra (?:chius|eliminat|cancellat)\\w+)\\b"),this.fu_1=this.zv("access\\w+ (?:non autorizzat\\w+|anomal\\w+|sospett\\w+|insolit\\w+)|attivita (?:insolit\\w+|sospett\\w+|anomal\\w+)|moviment\\w+ (?:sospett\\w+|anomal\\w+|stran\\w+|insolit\\w+)|stran\\w+ moviment\\w+|operazion\\w+ (?:sospett\\w+|fraudolent\\w+|non autorizzat\\w+|in uscita|anomal\\w+)|pagament\\w+ (?:sospett\\w+|in uscita|non autorizzat\\w+|in attesa di autorizzazione)|in fase di autorizzazione|richiest\\w+ un.? ?autorizzazione|se non (?:sei|e) stat[oa] (?:tu|lei)|se non (?:ha|hai) effettuato|se non (?:l.hai|l.ha) richiest\\w+|se non riconosc\\w+|uso improprio|violazion\\w+ (?:del |di |dei |delle )?(?:copyright|diritt\\w+ d.autore|norme|linee guida|termini|regole)|tentativ\\w+ di (?:accesso|frode|truffa|addebito)|bonific\\w+ (?:sospett\\w+|in uscita)|dispositivo non riconosciuto|(?:carta|carte|conto|account|utenza|profilo|app)\\b.{0,25}\\b(?:bloccat\\w+|sospes\\w+|limitat\\w+|disabilitat\\w+)|(?:bloccat\\w+|sospes\\w+|limitat\\w+) .{0,15}(?:carta|carte|conto|account|utenza|profilo)|mancata sicurezza"),this.gu_1=this.zv("\\b(?:verific|aggiorn|conferm|convalid|(?:re|ri)?inseri|complet|ricontroll)(?!(?:at|it|ut|t)[oaie]\\b|o\\b|iamo\\b)\\w* .{0,30}\\b(?:dati|identita|account|profilo|credenziali|utenza|informazioni|anagrafic\\w+|recapiti)\\b|\\briattiv\\w+|\\bsblocc\\w+|reimposta\\w+ .{0,12}password|proteggi .{0,15}account|verifica (?:subito|ora|qui|al)"),this.hu_1="(?<!non )(?<!mai )(?:mi serve|mi servono|comunic\\w+|dett\\w+|dirmi|dimmi|mi dica|mi dai|inviami|mandami|mandamelo|girami|leggimi|ho bisogno d\\w+|fornir\\w+|fornisc\\w+|inoltr(?!e\\b)\\w+)",this.iu_1="(?:codice|codici|pin|password|otp|credenziali|cvv|cvc)\\b(?! (?:fiscale|sconto|promo\\w*|cliente|ordine|postale|iban|di avviamento|ritiro|di ritiro|prenotazione|del wi-?fi|wi-?fi|della rete))",this.ju_1=vt([this.zv("\\b(?:codice|codici|pin|password|otp|credenziali|cvv|cvc)\\b(?! (?:fiscale|sconto|promo\\w*|cliente|ordine|postale|iban|di avviamento|ritiro|di ritiro|prenotazione|del wi-?fi|wi-?fi|della rete)).{0,40}\\b(?<!non )(?<!mai )(?:mi serve|mi servono|comunic\\w+|dett\\w+|dirmi|dimmi|mi dica|mi dai|inviami|mandami|mandamelo|girami|leggimi|ho bisogno d\\w+|fornir\\w+|fornisc\\w+|inoltr(?!e\\b)\\w+)"),this.zv("\\b(?<!non )(?<!mai )(?:mi serve|mi servono|comunic\\w+|dett\\w+|dirmi|dimmi|mi dica|mi dai|inviami|mandami|mandamelo|girami|leggimi|ho bisogno d\\w+|fornir\\w+|fornisc\\w+|inoltr(?!e\\b)\\w+)\\b.{0,40}\\b(?:codice|codici|pin|password|otp|credenziali|cvv|cvc)\\b(?! (?:fiscale|sconto|promo\\w*|cliente|ordine|postale|iban|di avviamento|ritiro|di ritiro|prenotazione|del wi-?fi|wi-?fi|della rete))"),this.zv("codice che (?:le|ti|vi) (?:arriva|e arrivato|abbiamo inviato|sta arrivando)"),this.zv("per (?:sbaglio|errore) .{0,40}\\bcodice\\b|\\bcodice\\b.{0,40}per (?:sbaglio|errore)")]),this.ku_1=this.zv("non comunicarl|non condivider|non rivelarl|non fornirl|non chiede mai"),this.lu_1=this.zv("pedaggi\\w* (?:non|in sospeso|insolut\\w+)|non (?:saldat|pagat|corrispost)\\w+|mancato pagamento|insolut\\w+|posizione .{0,20}irregolare|risulta irregolare|problema fiscale|(?:pagamento|pratica|importo|fattura|bolletta|multa) in sospeso|(?:pacco|spedizione|consegna|ordine) .{0,30}(?:in attesa|in giacenza|giacente|bloccat\\w+|trattenut\\w+|sospes\\w+|non consegnat\\w+|\\bferm[oa]\\b)|(?:spese|costi|tassa|tasse|oneri|contributo) (?:di (?:spedizione|dogana|sdoganamento|giacenza|consegna|riconsegna)|doganal\\w+)|\\bdi dogana\\b|\\bdazi\\b|indirizzo (?:incompleto|errato|mancante)"),this.mu_1=this.zv("\\b(?:paga(?:re|te|lo|la|li)?|paghi|salda(?:re|te|lo|la)?|saldi(?! (?:fino|estiv\\w+|invernal\\w+|di fine|su tutt\\w+|del |dal |al \\d|e sconti|-))|regolarizz(?:a|i|are|ate)|versa(?:re|te|li)?|versi|effettua\\w* (?:il |un )?(?:pagamento|versamento))\\b .{0,45}(?:\\bora\\b|subito|adesso|\\bqui\\b|entro|al link|(?:su|a|da) (?:questo|quel|il) link|xlinkx|in modo sicuro|per evitare|per la riconsegna|per lo sblocco)|per saldare|per regolarizzare"),this.nu_1=this.zv("\\b(?:pag(?:a|hi|are|ate|amento|ando)|sald(?:a|i|are|ate)|vers(?:a|i|are|ate|amento)|regolarizz\\w+)\\b|\\b\\d+(?:[.,]\\d{1,2})? ?(?:euro|eur|\u20AC)|(?:\u20AC|eur) ?\\d"),this.ou_1=this.zv("per (?:ricevere|incassare|ottenere|accettare|riscuotere|sbloccare) (?:il |i |la |l.)?(?:pagamento|soldi|denaro|somma|importo|accredito|bonifico|incasso)|ho (?:gia )?(?:pagato|effettuato il pagamento).{0,60}(?:conferma|ricev|accett)\\w*|per (?:confermare|completare) la vendita|ritir\\w+ (?:il |i )?(?:pagamento|soldi|denaro) (?:qui|al link|su)"),this.pu_1=this.zv("\\bcarta\\b|\\bcodice\\b|\\bcvv\\b|sportello|\\batm\\b|bancomat|ricaric\\w+|scansion\\w+|qr"),this.qu_1="(?:\\bchiam\\w+|contatt\\w+|richiam\\w+|telefon\\w+|rivolg\\w+|\\bal numero\\b|\\bnumero\\b)",this.ru_1=this.zv("(?:\\bchiam\\w+|contatt\\w+|richiam\\w+|telefon\\w+|rivolg\\w+|\\bal numero\\b|\\bnumero\\b).{0,100}xtelx|xtelx.{0,60}(?:\\bchiam\\w+|contatt\\w+|richiam\\w+|telefon\\w+|rivolg\\w+|\\bal numero\\b|\\bnumero\\b)"),this.su_1=this.zv("\\b(?:di|su|da|del|app|staff|team|annunci|con|grazie a) subito\\b|\\bsubito(?= ?xdomx)"),this.tu_1="(?:ricaric\\w+|postepay|western union|money ?gram|cart[ae] regalo|buon[oi] (?:regalo|acquisto)|amici e (?:familiari|parenti)|bitcoin|cripto\\w*|crypto\\w*)",this.uu_1="(?:\\bcaparra|\\bacconto|\\banticipo|\\banticipat\\w+|\\bin anticipo|prima della (?:consegna|spedizione)|spese di (?:spedizione|trasporto|viaggio)|per (?:bloccar\\w+|fermar\\w+|prenotar\\w+|riservar\\w+) (?:il |la |lo |l.)?\\w+)",this.vu_1=this.zv("(?:\\bcaparra|\\bacconto|\\banticipo|\\banticipat\\w+|\\bin anticipo|prima della (?:consegna|spedizione)|spese di (?:spedizione|trasporto|viaggio)|per (?:bloccar\\w+|fermar\\w+|prenotar\\w+|riservar\\w+) (?:il |la |lo |l.)?\\w+).{0,120}(?:ricaric\\w+|postepay|western union|money ?gram|cart[ae] regalo|buon[oi] (?:regalo|acquisto)|amici e (?:familiari|parenti)|bitcoin|cripto\\w*|crypto\\w*)|(?:ricaric\\w+|postepay|western union|money ?gram|cart[ae] regalo|buon[oi] (?:regalo|acquisto)|amici e (?:familiari|parenti)|bitcoin|cripto\\w*|crypto\\w*).{0,120}(?:\\bcaparra|\\bacconto|\\banticipo|\\banticipat\\w+|\\bin anticipo|prima della (?:consegna|spedizione)|spese di (?:spedizione|trasporto|viaggio)|per (?:bloccar\\w+|fermar\\w+|prenotar\\w+|riservar\\w+) (?:il |la |lo |l.)?\\w+)"),this.wu_1=this.zv("(?:continuiamo|sentiamoci|scrivimi|scrivetemi|contattami|contattatemi|passiamo|spostiamoci|parliamo|rispondimi) (?:su|in|via) (?:whatsapp|telegram|mail|email)"),this.xu_1=this.zv("(?:pag\\w+|vers\\w+|ricaric\\w+|deposit\\w+|invi\\w+) .{0,50}per (?:sbloccare|ritirare|prelevare|ricevere|riscuotere|attivare) .{0,30}(?:guadagn|commission|compens|vincit|profitt|saldo|fondi|stipendi|bonus|prelievo)\\w*|per (?:sbloccare|ritirare|prelevare|riscuotere) .{0,40}(?:devi|deve|bisogna|occorre|serve|e necessario) .{0,25}(?:pag|vers|ricaric|deposit)\\w+|deposito (?:minimo|iniziale|cauzionale) .{0,40}(?:guadagn|compit|livello|sblocc)\\w*"),this.yu_1=vt([this.zv("(?:ti ho|t.ho|ti e|ti arriva|ti arrivera|ti sta arrivando|ti dovrebbe arrivare|dovrebbe arrivarti|hai ricevuto|ti hanno|riceverai) .{0,50}\\bcodice\\b.{0,80}(?:mandamelo|inviamelo|giramelo|dimmelo|rimandamelo|inoltramelo|me lo (?:mandi|giri|invii|dici|puoi|inoltri|rimandi)|puoi (?:mandar|girar|inviar|dir|inoltrar)\\w*|mi (?:mandi|giri|dici|invii) )"),this.zv("(?:mandami|inviami|girami|dimmi|inoltrami) .{0,30}\\bcodice\\b .{0,40}(?:che ti (?:e arrivato|arriva|ho mandato|hanno mandato)|ricevuto|per sms|a 6 cifre|di verifica)")]),this.zu_1=this.zv("\\bvota\\w* (?:per )?(?:me|mia|mio|la mia|il mio|mia figlia|mio figlio|mia nipote|mio nipote)\\b|puoi votar\\w+|mi (?:dai|daresti|puoi dare) (?:un|il tuo) voto|aiutami a vincere|ho bisogno del tuo voto"),this.av_1=this.zv("(?:assistenza|supporto|support|team|centro sicurezza|servizio clienti|help ?center|ufficio sicurezza) (?:clienti )?(?:di |del |della )?(?:revolut|paypal|instagram|facebook|meta|whatsapp|tiktok|vinted|subito|binance|coinbase|n26|hype|satispay|wise|telegram|google|apple|amazon)|(?:revolut|paypal|instagram|meta|facebook|tiktok|vinted|binance|whatsapp) (?:support|assistenza|supporto|security|sicurezza|help ?center|copyright)"),this.bv_1=this.zv("(?:compr\\w+|prend\\w+|mandami|inviami|acquist\\w+|servono|serve) .{0,50}(?:gift ?card|cart[ae] regalo|buon[oi] (?:regalo|amazon|steam|google play|apple|itunes))|(?:codic\\w+|foto) (?:della|delle|del|dei) (?:gift ?card|cart[ae] regalo|buon[oi])"),this.cv_1=this.zv("non ci siamo (?:ancora |mai )(?:vist|incontrat)\\w+|appena (?:ci vediamo|arrivo in italia|torno in italia)|quando (?:verro|vengo|arrivo) in italia|bloccat\\w+ (?:in|all.|alla) (?:dogana|aeroporto|ospedale|frontiera)|sono (?:un |una )?(?:militare|medico|ingegnere|chirurgo|soldato) .{0,40}(?:missione|piattaforma|estero|onu|siria|yemen)|(?:eredita|pacco con (?:soldi|denaro|oro)) .{0,60}(?:tasse|spese|sblocc)\\w*"),this.dv_1=this.zv("comunicazion\\w+ (?:urgent\\w+ |important\\w+ )?che (?:la|ti|vi) riguard\\w+|importanti comunicazioni|comunicazioni urgenti|comunicazion\\w+ important\\w+|deve (?:essere )?contattat\\w+|pratica che (?:la|ti) riguarda"),this.ev_1=this.zv("\\bhai vinto\\b|\\bha vinto\\b|sei (?:il|la|stat\\w+) .{0,12}(?:fortunat|vincit|estratt)\\w+|congratulazioni|complimenti!|\\bpremio\\b|gift ?card|buono (?:regalo|spesa|amazon|sconto di)|riscatt\\w+|\\bin omaggio\\b|\\bgratis\\b"),this.fv_1=this.zv("\\brimbors\\w+|hai pagato .{0,25}in piu|accredito in attesa|somma (?:da ricevere|a tuo favore)|\\bbonus\\b .{0,20}(?:spetta|disponibile|da ritirare)"),this.gv_1=this.zv("lavoro (?:da remoto|da casa|part.?time|online|extra)"),this.hv_1=this.zv("\\bselezionat[oa]\\b|guadagn\\w+(?! (?:gli |degli |piu )?interessi)|(?:euro|\u20AC) al giorno|compiti (?:semplici|pagati|giornalieri)|valutando|recension\\w+ (?:pagat\\w+|retribuit\\w+)|mettere like|commission\\w+ giornalier\\w+|\\bassumiamo\\b|offerta di lavoro|opportunita di lavoro|risorse umane|\\brecruiter\\b|stipendio (?:giornaliero|fino a)|secondo reddito"),this.iv_1=this.zv("investiment\\w+|guadagn\\w+ (?:garantit|sicur|cert|assicurat)\\w+|recupero (?:dei |di )?(?:fondi|crediti|soldi)|rendiment\\w+ (?:garantit\\w+|sicur\\w+|del \\d+)|\\btrading\\b|\\bcripto\\w*|\\bcrypto\\w*|\\bbitcoin\\b|piattaforma .{0,25}(?:guadagn|profitt)\\w+|\\bprofitt\\w+|raddoppi\\w+|vers\\w+ .{0,25}per sbloccare|tassa di sblocco|commissione di (?:sblocco|prelievo)|recuper\\w+ (?:i tuoi|i suoi|il tuo|il suo) (?:soldi|fondi|denaro)"),this.jv_1=this.zv("numero sbagliato|sbagliato numero|sembri una (?:brava|bella|bell.) ?persona|che lavoro fai|di dove sei|possiamo (?:essere amici|conoscerci)|piacere di conoscerti|il destino"),this.kv_1=this.zv("\\b(?:mamma|papa|mami|mammina|babbo|nonna|nonno|zia|zio)\\b"),this.lv_1=this.zv("nuovo numero|numero nuovo|cambiato numero|cambiato (?:il )?(?:telefono|cellulare)|(?:telefono|cellulare|telefonino|smartphone)\\b.{0,12}\\b(?:rotto|caduto|bagnato|rubato|perso|guasto)|\\b(?:rotto|caduto|perso|rubato|rotta)\\b.{0,12}(?:telefono|cellulare|telefonino|schermo|sim)|schermo .{0,15}rotto|salva(?:lo| questo numero| il numero)|scrivimi (?:qui|su whatsapp)|mandami .{0,20}whatsapp|mandarmi .{0,20}whatsapp"),this.mv_1=this.zv("\\bti chiamo\\b|\\bvi chiamo\\b|ci sentiamo|ci vediamo|\\bchiamami\\b|passo (?:da te|a casa)|a casa"),this.nv_1=this.zv("\\bbonific\\w+|\\biban\\b|ricaric\\w+ .{0,15}(?:postepay|carta|prepagata)|mi (?:presti|mandi|puoi mandare|servono .{0,12}(?:euro|soldi))|puoi (?:farmi|pagar\\w+|mandarmi|anticipar\\w+|prestarmi)|pagare (?:una|la|un) (?:bolletta|fattura|multa|affitto)|ti rido (?:tutto|i soldi)|ti restituisco|western union|money ?gram|buoni (?:regalo|acquisto)|(?<!saldo in )(?<!fondi in )\\bcontanti\\b|\\bcauzione\\b"),this.ov_1=this.zv("gioiell\\w+|\\boro\\b|prezios\\w+|\\bdenaro\\b|\\bsoldi\\b|risparmi"),this.pv_1=this.zv("non (?:dire|dica|dirlo|parlarne|parli|ditelo) .{0,30}(?:nessuno|niente|nulla|impiegat\\w+|famili\\w+|figli\\w*|marito|moglie|cassier\\w+|direttore)|non chiamarmi|non (?:mi )?(?:puoi|posso) chiamar\\w+|microfono .{0,15}(?:rotto|non funziona|guasto)|non riattacc\\w+|rest[ia] in linea|riman\\w+ (?:in linea|al telefono)|non faccia capire|indagine in corso|non avvis\\w+ nessuno|deve restare tra noi"),this.qv_1=this.zv("conto (?:sicuro|di sicurezza|provvisorio|protetto|temporaneo|di appoggio|tecnico|di transito|cautelativo)|mett\\w+ in sicurezza|mett\\w+ al sicuro|salvare i (?:suoi |tuoi )?(?:soldi|risparmi|fondi)|proteggere (?:il|i) (?:suo |suoi |tuo |tuoi )?(?:denaro|soldi|risparmi|conto)|nuovo conto .{0,30}(?:aperto|a suo nome|a tuo nome)|bonifico .{0,25}(?:di sicurezza|cautelativo|istantaneo (?:verso|su))|nuovo beneficiario|conto di sicurezza"),this.rv_1=this.zv("carabinier\\w+|\\bpolizia\\b|\\bquestura\\b|guardia di finanza|maresciall\\w+|\\bispettor\\w+|\\bprocura\\b|\\bmagistrat\\w+|\\bcaserma\\b|\\bbrigadiere\\b|incidente .{0,40}(?:figli\\w+|nipote)|arrestat\\w+|in stato di fermo"),this.sv_1=this.zv("(?:ufficio|operatore|servizio|reparto|centro) (?:anti ?frode|frodi|sicurezza)|\\banti ?frode della\\b|(?:la|ti) chiamo dall\\w+ (?:sua |tua )?banca|operatore della (?:sua |tua )?banca|la contatto per conto d\\w+ (?:sua |tua )?banca"),this.tv_1=this.zv("l.app della (?:tua |sua )?banca\\b.{0,60}\\b(?:conferm\\w+|autorizz\\w+|approv\\w+)|\\b(?:conferm\\w+|autorizz\\w+|approv\\w+)\\b.{0,60}l.app della (?:tua |sua )?banca"),this.uv_1=this.zv("\\bpin\\b|\\bcarta\\b|tessera|\\bcodic\\w+|appoggi\\w+|avvicin\\w+"),this.vv_1=this.zv("(?:la|ti) guido (?:io|passo)|passo passo|apr[ai] l.app|accend[ai] il computer|si colleghi al sito|collegati al sito|(?:le|ti) arriva (?:adesso|ora|subito) (?:la richiesta|una notifica|un codice|una richiesta)|deve solo confermare|devi solo confermare|autorizz\\w+ .{0,25}dall.app|conferm\\w+ (?:la notifica|nell.app|l.operazione dall)"),this.wv_1=this.zv("\\banydesk\\b|team ?viewer|quicksupport|rustdesk|\\bsupremo\\b|iperius|airdroid|condivi\\w+ (?:lo |il tuo |il suo )?schermo|controllo remoto|assistenza (?:remota|da remoto)|(?:install\\w+|scaric\\w+) .{0,30}(?:app|applicazione|programma)\\b.{0,25}(?:sicurezza|assistenza|supporto|protezione|antivirus)"),this.xv_1=this.zv("i soldi (?:tornano|rientrano|le verranno|ti verranno)|torna tutto a posto|stia tranquill\\w+|stai tranquill\\w+|non si preoccupi|sono qui per aiutar"),this.yv_1=this.zv("\\bchiam\\w+|contatt\\w+|richiam\\w+|telefon\\w+|rivolg\\w+|\\bal numero\\b|numero xtelx")}zv(t){return R.sa(t)}},Co=class{constructor(t,n,i,e,r){x(),n=n===l?null:n,i=i===l?3:i,e=e===l?5:e,r=r===l?.9:r,this.wk_1=t,this.xk_1=n,this.yk_1=i,this.zk_1=e,this.al_1=r}bl(t){var n=oa().mh(t.ht_1),i=n.yg_1,e=Xt.n1(),r=this.wk_1.no(i),o;r.g1()?o=A(i,x().mt_1):o=!0;for(var s=o,c=A(i,x().nt_1),u=!1,_=n.zg_1,f=E.i1(),v=_.d1();v.e1();){var p=v.f1();p.ph_1&&f.t(p)}var h=f,z;if(!h.g1())z=!0;else{var I;n.zg_1.g1()?I=!1:I=A(i,x().cu_1),z=I}var y=z;if(!h.g1()){var q;t:{var F;if(g(h,N)?F=h.g1():F=!1,F){q=!0;break t}for(var L=h.d1();L.e1();){var Z=L.f1();if(!(this.wk_1.mo(Z.oh_1)!=null||Kn(this,Z.oh_1))){q=!1;break t}}q=!0}var ut=q;if(!ut){e.t(cn());var H;t:{var X;if(g(h,N)?X=h.g1():X=!1,X){H=!1;break t}for(var ot=h.d1();ot.e1();){var Ct=ot.f1();if(oa().vs(Ct.oh_1)||oa().ws(Ct.oh_1)){H=!0;break t}}H=!1}H&&e.t(D_());var G;t:{var pt;if(g(h,N)?pt=h.g1():pt=!1,pt){G=!1;break t}for(var tt=h.d1();tt.e1();){var _t=tt.f1(),at;if(this.wk_1.mo(_t.oh_1)==null){var wt;if(!r.g1())wt=!0;else{var Nt=this.wk_1.zn_1,zt;a:{var Lt;if(g(Nt,N)?Lt=Nt.g1():Lt=!1,Lt){zt=!1;break a}for(var Ft=Nt.d1();Ft.e1();){var qt=Ft.f1();if(tu(this,_t.oh_1,qt)){zt=!0;break a}}zt=!1}wt=zt}at=wt}else at=!1;if(at){G=!0;break t}}G=!1}var ht=G;ht?e.t(_0()):c?e.t(yo()):s&&(u=!0)}}y&&A(i,x().cu_1)&&e.t(n0());var et=t.it_1,nt;et==null?nt=null:nt=w(ra(yt(et)?et:S()));var Bt=nt,ft;Bt==null?ft=null:ft=Bt.toLowerCase();var Et=ft,Vt;Et==null?Vt=null:Vt=Et==="subito"||j(Et,"subito.it")||j(Et,"subito ");var ka=Vt===!0,sa=x().su_1.ya(i," "),ha;if(ka){var Aa=w(L1(yt(sa)?sa:S()));ha=Nn(Aa,"subito")}else ha=sa;var ma=ha;x().du_1.ua(ma)&&e.t(Li()),A(i,x().eu_1)&&e.t(Gn()),A(i,x().fu_1)&&e.t(Yn()),A(i,x().gu_1)&&e.t(Fi());var Ia=x().ju_1,ga;t:{var Va;if(g(Ia,N)?Va=Ia.g1():Va=!1,Va){ga=!1;break t}for(var An=Ia.d1();An.e1();){var ni=An.f1();if(A(i,ni)){ga=!0;break t}}ga=!1}ga&&e.t(Vi());var Ja;n.bh_1?Ja=!h.g1():Ja=!1,Ja&&e.t(rm()),A(i,x().lu_1)&&e.t(ln());var _n;if(A(i,x().mu_1)){var In;n.zg_1.g1()?In=!n.ah_1.g1():In=!0,_n=In}else _n=!1;_n&&e.t(Vn()),e.y1(cn())&&e.y1(ln())&&A(i,x().nu_1)&&e.t(f0());var ii;if(u){var ja;t:{var fn;if(g(e,N)?fn=e.g1():fn=!1,fn){ja=!1;break t}for(var ei=e.d1();ei.e1();){var Ua=ei.f1();if(Ua.equals(n0())||Ua.equals(Li())||Ua.equals(Gn())||Ua.equals(Yn())||Ua.equals(Fi())||Ua.equals(ln())||Ua.equals(Vn())){ja=!0;break t}}ja=!1}ii=ja}else ii=!1;ii&&e.t(yo()),A(i,x().dv_1)&&e.t(nu());var ri;if(A(i,x().ou_1)){var Cn;n.zg_1.g1()?Cn=A(i,x().pu_1):Cn=!0,ri=Cn}else ri=!1;ri&&e.t(h0()),A(i,x().wu_1)&&e.t(lm()),A(i,x().vu_1)&&e.t(ae()),A(i,x().xu_1)&&e.t(Ho());var Bn=x().yu_1,ba;t:{var Sn;if(g(Bn,N)?Sn=Bn.g1():Sn=!1,Sn){ba=!1;break t}for(var ie=Bn.d1();ie.e1();){var Yo=ie.f1();if(A(i,Yo)){ba=!0;break t}}ba=!1}ba&&e.t($i());var Wo;A(i,x().zu_1)?Wo=!n.zg_1.g1():Wo=!1,Wo&&e.t(G_()),A(i,x().av_1)&&e.t(cm()),A(i,x().bv_1)&&e.t(te()),A(i,x().cv_1)&&e.t(m0()),A(i,x().ev_1)&&e.t(K_()),A(i,x().fv_1)&&e.t(Po());var Xo;if(A(i,x().hv_1))Xo=!0;else{var Qo;A(i,x().gv_1)?Qo=!n.zg_1.g1():Qo=!1,Xo=Qo}Xo&&e.t(Uo()),A(i,x().iv_1)&&e.t(Do()),A(i,x().jv_1)&&e.t(Ko());var ee=A(i,x().nv_1);ee&&e.t(kn()),A(i,x().pv_1)&&e.t(v0()),A(i,x().qv_1)&&e.t(Ji()),A(i,x().sv_1)&&e.t(To()),A(i,x().vv_1)&&e.t(ai()),A(i,x().wv_1)&&e.t(Oo());var Zo,Vo=n.zg_1,re;t:{var Jo;if(g(Vo,N)?Jo=Vo.g1():Jo=!1,Jo){re=!1;break t}for(var b0=Vo.d1();b0.e1();){var Q_=b0.f1();if(x().wt_1.ua(Q_.nh_1)){re=!0;break t}}re=!1}if(re?Zo=!0:Zo=A(i,x().xt_1),Zo)e.t(ne());else{var $o,oe;t:{var ts;if(g(h,N)?ts=h.g1():ts=!1,ts){oe=!1;break t}for(var w0=h.d1();w0.e1();){var as=w0.f1();if(this.wk_1.mo(as.oh_1)==null&&!Kn(this,as.oh_1)&&!im(this,as.oh_1)){oe=!0;break t}}oe=!1}if(oe){var ns;if(A(i,x().yt_1))ns=!0;else{var is;if(A(i,x().zt_1)){var es;if(s||c||A(i,x().au_1))es=!0;else{var se;t:{var rs;if(g(e,N)?rs=e.g1():rs=!1,rs){se=!1;break t}for(var N0=e.d1();N0.e1();){var os=N0.f1();if(os.equals(Yn())||os.equals(Gn())||os.equals(ln())){se=!0;break t}}se=!1}es=se}is=es}else is=!1;ns=is}$o=ns}else $o=!1;$o&&e.t(Go())}A(i,x().xv_1)&&e.t(om()),A(i,x().rv_1)&&(e.t(H_()),(ee||A(i,x().ov_1))&&e.t(d0())),x().ut_1.ua(t.ht_1)&&e.t(Lo());var ss;if(n.ah_1.g1()?ss=!1:ss=A(i,x().yv_1),ss){for(var Z_=n.ah_1,z0=E.i1(),E0=Z_.d1();E0.e1();){var x0=E0.f1();this.wk_1.lo(x0.rs_1).g1()&&z0.t(x0)}var V_=z0,ls=n.ah_1,le;t:{var cs;if(g(ls,N)?cs=ls.g1():cs=!1,cs){le=!1;break t}for(var k0=ls.d1();k0.e1();){var J_=k0.f1();if(J_.ss_1){le=!0;break t}}le=!1}if(le)e.t(Zi());else{var us,_s;if(V_.g1()?_s=!1:_s=A(i,x().ru_1),_s){var fs;if(s)fs=!0;else{var ce;t:{var vs;if(g(e,N)?vs=e.g1():vs=!1,vs){ce=!1;break t}for(var A0=e.d1();A0.e1();){var vn=A0.f1();if(vn.equals(Li())||vn.equals(Yn())||vn.equals(nu())||vn.equals(ln())||vn.equals(Gn())||vn.equals(Fi())||vn.equals(Vn())){ce=!0;break t}}ce=!1}fs=ce}us=fs}else us=!1;us&&e.t(qo())}}var $_=t.jt_1===!1;!$_&&A(i,x().kv_1)&&A(i,x().lv_1)&&e.t(Ro());var ds,ps,hs,ms;if(A(i,x().ot_1)){var gs=x().pt_1,ue;t:{var bs;if(g(gs,N)?bs=gs.g1():bs=!1,bs){ue=!1;break t}for(var I0=gs.d1();I0.e1();){var tf=I0.f1();if(A(i,tf)){ue=!0;break t}}ue=!1}ms=ue}else ms=!1;if(ms){var _e;t:{var ws;if(g(e,N)?ws=e.g1():ws=!1,ws){_e=!0;break t}for(var C0=e.d1();C0.e1();){var af=C0.f1();if(x().qt_1.y1(af)){_e=!1;break t}}_e=!0}hs=_e}else hs=!1;if(hs){var Ns=n.zg_1,fe;t:{var zs;if(g(Ns,N)?zs=Ns.g1():zs=!1,zs){fe=!0;break t}for(var B0=Ns.d1();B0.e1();){var Es=B0.f1();if(Es.ph_1&&this.wk_1.mo(Es.oh_1)==null&&!Kn(this,Es.oh_1)){fe=!1;break t}}fe=!0}ps=fe}else ps=!1;ps?ds=n.ah_1.g1():ds=!1;var S0=ds;S0&&e.u3(x().rt_1);for(var xs=0,y0=e.d1();y0.e1();){var nf=y0.f1(),ef=xs;xs=ef+nf.ft_1|0}var Da=xs;e.y1(ae())&&e.y1(kn())&&(Da=Da-kn().ft_1|0),e.y1(Ro())&&!ee&&A(i,x().mv_1)&&(Da=Da-2|0),n.bh_1&&A(i,x().ku_1)&&n.zg_1.g1()&&n.ah_1.g1()&&(Da=Da-2|0);var q0=this.xk_1,ks=q0==null?null:q0.ls(t.ht_1),Ca=Da>=this.zk_1?xn():Da>=this.yk_1?Hn():sn(),As;if(Ca.equals(Hn())){var ve;t:{var Is;if(g(e,N)?Is=e.g1():Is=!1,Is){ve=!0;break t}for(var P0=e.d1();P0.e1();){var rf=P0.f1();if(!x().st_1.y1(rf)){ve=!1;break t}}ve=!0}As=ve}else As=!1;As&&(Ca=sn()),Ca.equals(Hn())&&t.it_1!=null&&e.equals(Un(ai()))&&n.zg_1.g1()&&n.ah_1.g1()&&!ee&&!n.bh_1&&A(i,x().tv_1)&&!A(i,x().uv_1)&&(Ca=sn(),e.e7());var Cs;if(n.zg_1.g1())Cs=!1;else{var Bs=n.zg_1,de;t:{var Ss;if(g(Bs,N)?Ss=Bs.g1():Ss=!1,Ss){de=!0;break t}for(var R0=Bs.d1();R0.e1();){var T0=R0.f1();if(!(this.wk_1.mo(T0.oh_1)!=null||Kn(this,T0.oh_1))){de=!1;break t}}de=!0}Cs=de}var of=Cs,ys;if(!Ca.equals(sn())&&of){var pe;t:{var qs;if(g(e,N)?qs=e.g1():qs=!1,qs){pe=!0;break t}for(var O0=e.d1();O0.e1();){var sf=O0.f1();if(x().tt_1.y1(sf)){pe=!1;break t}}pe=!0}ys=pe}else ys=!1;ys&&(Ca=sn()),Ca.equals(sn())&&ks!=null&&ks>=this.al_1&&!(n.bh_1&&h.g1())&&!S0&&(Ca=Hn(),e.t(sm()));var lf=Ca,Ps;if(Ca.equals(sn()))Ps=null;else{var cf=!r.g1();Ps=em(this,e,s,cf)}for(var uf=Ps,_f=Da,L0=n.ah_1,F0=E.s(st(L0,10)),M0=L0.d1();M0.e1();){var ff=M0.f1(),vf=ff.rs_1;F0.t(vf)}return new Ao(lf,uf,e,_f,F0,r,n.bh_1,ks,s)}ct(t){var n=t.toLowerCase(),i=on(n,It([46]));if(this.wk_1.mo(i)!=null||Kn(this,i))return null;var e=this.wk_1.zn_1,r;t:{for(var o=e.d1();o.e1();){var s=o.f1();if(tu(this,i,s)){r=s;break t}}r=null}return r}bt(t){return this.wk_1.mo(t)!=null||Kn(this,t)}},Bo=class{constructor(){i0=this;var t=this;t.pf_1=new Int32Array([1116352408,1899447441,-1245643825,-373957723,961987163,1508970993,-1841331548,-1424204075,-670586216,310598401,607225278,1426881987,1925078388,-2132889090,-1680079193,-1046744716,-459576895,-272742522,264347078,604807628,770255983,1249150122,1555081692,1996064986,-1740746414,-1473132947,-1341970488,-1084653625,-958395405,-710438585,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,-2117940946,-1838011259,-1564481375,-1474664885,-1035236496,-949202525,-778901479,-694614492,-200395387,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,-2067236844,-1933114872,-1866530822,-1538233109,-1090935817,-965641998])}jo(t){return t.normalize("NFD")}qf(t){var n=new Int32Array([1779033703,-1150833019,1013904242,-1521486534,1359893119,-1694144372,528734635,1541459225]),i=kt(t.length),e=Sa(i,kt(8)),r=m(((t.length+9|0)+63|0)/64|0,64),o=new Int8Array(r),s=t.length,c=t;c1(c,o,0,0,s),o[t.length]=-128;var u=0;if(u<8)do{var _=u;u=u+1|0,o[(r-1|0)-_|0]=Vc(Zc(e,m(8,_)))}while(u<8);var f=new Int32Array(64),v=Sc(sl(0,r),64),p=v.r1_1,h=v.s1_1,z=v.t1_1;if(z>0&&p<=h||z<0&&h<=p)do{var I=p;p=p+z|0;var y=0;if(y<16)do{var q=y;y=y+1|0,f[q]=(o[I+m(4,q)|0]&255)<<24|(o[(I+m(4,q)|0)+1|0]&255)<<16|(o[(I+m(4,q)|0)+2|0]&255)<<8|o[(I+m(4,q)|0)+3|0]&255}while(y<16);var F=16;if(F<64)do{var L=F;F=F+1|0;var Z=za(f[L-15|0],7)^za(f[L-15|0],18)^(f[L-15|0]>>>3|0),ut=za(f[L-2|0],17)^za(f[L-2|0],19)^(f[L-2|0]>>>10|0);f[L]=((f[L-16|0]+Z|0)+f[L-7|0]|0)+ut|0}while(F<64);var H=n[0],X=n[1],ot=n[2],Ct=n[3],G=n[4],pt=n[5],tt=n[6],_t=n[7],at=0;if(at<64)do{var wt=at;at=at+1|0;var Nt=za(G,6)^za(G,11)^za(G,25),zt=G&pt^~G&tt,Lt=(((_t+Nt|0)+zt|0)+this.pf_1[wt]|0)+f[wt]|0,Ft=za(H,2)^za(H,13)^za(H,22),qt=H&X^H&ot^X&ot,ht=Ft+qt|0;_t=tt,tt=pt,pt=G,G=Ct+Lt|0,Ct=ot,ot=X,X=H,H=Lt+ht|0}while(at<64);n[0]=n[0]+H|0,n[1]=n[1]+X|0,n[2]=n[2]+ot|0,n[3]=n[3]+Ct|0,n[4]=n[4]+G|0,n[5]=n[5]+pt|0,n[6]=n[6]+tt|0,n[7]=n[7]+_t|0}while(I!==h);var et=new Int8Array(32),nt=0;if(nt<8)do{var Bt=nt;nt=nt+1|0;var ft=0;if(ft<4)do{var Et=ft;ft=ft+1|0,et[m(4,Bt)+Et|0]=Jt(n[Bt]>>>(24-m(8,Et)|0)|0)}while(ft<4)}while(nt<8);return et}},So=class{constructor(t){this.aw_1=t}yb(t,n){return this.aw_1(t,n)}compare(t,n){return this.yb(t,n)}q2(){return this.aw_1}equals(t){var n;if(t!=null&&g(t,Pa)){var i;t!=null&&g(t,qa)?i=T(this.q2(),t.q2()):i=!1,n=i}else n=!1;return n}hashCode(){return K(this.q2())}};function cp(a){return Bl(gl(a&255,16),2,48)}function up(a,t){return Fo().nf(a.cf_1,t)}var Ol;function Fo(){return Ol===l&&new Dr,Ol}function _p(a){return t=>up(a,t)}function fp(a,t,n){if(a.bg_1.g1())return!1;var i=n.tg_1,e;t:{var r;if(g(i,N)?r=i.g1():r=!1,r){e=!1;break t}for(var o=i.d1();o.e1();){var s=o.f1();if(a.bg_1.y1(Fo().of(s))){e=!0;break t}}e=!1}if(e)return!0;var c=oa().mh(t).zg_1,u;t:{var _;if(g(c,N)?_=c.g1():_=!1,_){u=!1;break t}for(var f=c.d1();f.e1();){var v=f.f1();if(a.bg_1.y1(lu().bi(v.oh_1))){u=!0;break t}}u=!1}return u}function vp(a,t,n,i,e){var r=e&&Mh().wi(t,i),o=r&&a.yf_1.lj_1;return new Za(ih(),t,n.nj_1,n.pj_1,o?fu:ct,o?"Riattacca":n.oj_1,r,r?a.sf_1.ze_1/2|0:0,o,0)}function dp(a,t,n,i,e,r){return i=i===l?!1:i,e=e===l?!0:e,vp(a,t,n,i,e)}var Ll;function pp(){return Ll===l&&new Kr,Ll}function Tt(a,t,n,i,e,r,o,s){var c=mu(),u=a.qg_1,_;u==null?_=null:_=t.uf_1.ik("cat."+u.g2_1);var f=_,v=f==null?null:f.pj_1,p=v==null?null:qi(v),h=bn(Pi(fa(p==null?r:p),n),3);return new Za(c,a.pg_1,e,h,o,s,l,l,l,l,i==null?null:i.jk_1)}function hp(){return!1}function mp(a){return()=>a.bg_1}var Fl;function lu(){return Fl===l&&new Gr,Fl}var Ml;function Mo(){return Ml===l&&new Yr,Ml}var cu,uu,_u,M1;function r0(){if(M1)return mt;M1=!0,cu=new Wn("RECEIVE_ONLY",0),uu=new Wn("ALSO_OUTBOUND",1),_u=new Wn("UNCLASSIFIED",2)}function gp(a,t){var n=a.eo_1,i=t.jk_1,e=n.d2(i),r;if(e==null){for(var o=Xt.n1(),s=t.lk_1.d1();s.e1();){var c=s.f1(),u=wl(Ma().ho(c),"!",""),_=w(ra(yt(u)?u:S()));_.length>=3&&o.t(_);var f=qi(Xa(_,It([32,45])));f.length>=3&&!Ma().fo_1.y1(f)&&o.t(f)}for(var v=E.s(st(o,10)),p=o.d1();p.e1();){var h=p.f1(),z=Xa(h,It([32])),I=R.sa("(?<![a-z0-9])"+ea(z,"\\s*",l,l,l,l,bp)+"(?![a-z0-9])");v.t(I)}var y=v;n.x4(i,y),r=y}else r=e;return r}var jl;function Ma(){return jl===l&&new Zr,jl}function bp(a){return Ha().ia(a)}function wp(){return r0(),cu}function Np(){return r0(),uu}function zp(){return r0(),_u}var fu;var ct;var vu;var Ep,xp,kp,Ap,Ip,Cp,Bp,Sp,yp,qp,du,Pp,Rp,Tp,Op,Lp,Fp,Mp,jp,Up,Dp,Kp,Hp,Gp,pu,Yp,Wp,Xp,Qp,Zp,Vp,Jp,$p,th,ah,hu,nh,j1;function o0(){if(j1)return mt;j1=!0,Ep=new O("CALL_UNKNOWN",0),xp=new O("CALL_BANK_NUMBER",1),kp=new O("CALL_BANK_NEVER_CALLS",2),Ap=new O("CALL_FROM_SMS_NUMBER",3),Ip=new O("CALL_AFTER_ALARM_SMS",4),Cp=new O("CALL_HIDDEN",5),Bp=new O("CALL_FOREIGN",6),Sp=new O("CALL_OUT_TO_SMS_NUMBER",7),yp=new O("CALL_OUT_PREMIUM",8),qp=new O("CALL_OUT_OFFICIAL",9),du=new O("MESSAGE",10),Pp=new O("PAUSE_BANK_APP",11),Rp=new O("PAUSE_CODE",12),Tp=new O("PAUSE_REMOTE_APP",13),Op=new O("NOTICE_BANK_APP",14),Lp=new O("NOTICE_CODE",15),Fp=new O("NEW_ACCESS",16),Mp=new O("PAUSE_MONEY_HOP",17),jp=new O("PAUSE_NEW_FINANCE_APP",18),Up=new O("NOTICE_MONEY_HOP",19),Dp=new O("MAIL",20),Kp=new O("ACCOUNT_SECURITY",21),Hp=new O("SIM_CHANGE",22),Gp=new O("MESSAGE_FROM_CONTACT",23),pu=new O("SITE",24),Yp=new O("PHONE_APP",25),Wp=new O("PAUSE_INSTALLING",26),Xp=new O("PAUSE_NEW_APP",27),Qp=new O("PAUSE_SCREEN_SHARE",28),Zp=new O("NOTICE_SCREEN_SHARE",29),Vp=new O("INVEST_CHAIN",30),Jp=new O("INVEST_RISING",31),$p=new O("CHAT_CODE",32),th=new O("PAUSE_CODE_OUT",33),ah=new O("MONEY_REQUEST",34),hu=new O("RULE",35),nh=new O("SIDE_CHANNEL",36)}var Ul;function U1(){return Ul===l&&new to,Ul}function mu(){return o0(),du}function Rl(){return o0(),pu}function ih(){return o0(),hu}var Dl;function Kl(){return Dl===l&&new ao,Dl}var Hl;function eh(){return Hl===l&&new io,Hl}var rh,oh,sh,lh,ch,uh,_h,fh,gu,bu,vh,dh,ph,hh,mh,gh,D1;function wu(){if(D1)return mt;D1=!0,rh=new gt("HIGH_AMOUNT",0,!0),oh=new gt("BURST",1,!0),sh=new gt("PROBE_THEN_LARGE",2,!0),lh=new gt("REPEATED_DECLINES",3,!0),ch=new gt("DECLINED_ATTEMPT",4,!1),uh=new gt("PROBE_CHARGE",5,!1),_h=new gt("FOREIGN_CURRENCY",6,!1),fh=new gt("NIGHT",7,!1),gu=new gt("INSTANT_TRANSFER",8,!1),bu=new gt("NEW_PAYEE",9,!1),vh=new gt("DURING_CALL",10,!0),dh=new gt("AFTER_RED_MESSAGE",11,!0),ph=new gt("SERIES",12,!1),hh=new gt("GAMBLING",13,!1),mh=new gt("CRYPTO",14,!1),gh=new gt("REPEATED_TOP_UP",15,!1)}function bh(){return wu(),gu}function wh(){return wu(),bu}var Nh,zh,Eh,xh,kh,Ah,Ih,Ch,Bh,Sh,yh,Nu,K1;function qh(){if(K1)return mt;K1=!0,Nh=new Ht("UNKNOWN_IN",0,!0),zh=new Ht("RECENT_CONTACT_IN",1,!0),Eh=new Ht("BANK_NAME_CONTACT_IN",2,!0),xh=new Ht("LITTLE_KNOWN_IN",3,!1),kh=new Ht("BANK_NUMBER_IN",4,!0),Ah=new Ht("SUSPECT_IN",5,!0),Ih=new Ht("HIDDEN_IN",6,!0),Ch=new Ht("OUT_OFFICIAL",7,!1),Bh=new Ht("OUT_SUSPECT",8,!0),Sh=new Ht("OUT_OTHER",9,!1),yh=new Ht("OUT_UNKNOWN",10,!1),Nu=new Ht("GENERIC",11,!1)}var Gl;function Ph(){return Gl===l&&new ro,Gl}function Rh(){return qh(),Nu}var Yl;function Th(){return Yl===l&&new so,Yl}var zu,Eu,xu,ku,H1;function jo(){if(H1)return mt;H1=!0,zu=new En("NOW",0,"Subito"),Eu=new En("HOUR",1,"Entro 1 ora"),xu=new En("DAYS",2,"Entro 24-48 ore"),ku=new En("LATER",3,"Nei giorni successivi")}var Wl;function Oh(){return Wl===l&&new lo,Wl}function Kt(){return jo(),zu}function Qa(){return jo(),Eu}function Dn(){return jo(),xu}function G1(){return jo(),ku}function Lh(){return I1([lt("app.tsv",ea(fa(`# Elenco delle altre app. Ogni pacchetto \xE8 stato letto su play.google.com l'11 dicembre 2026 (Official List v0.3, foglio \xABAltre app\xBB).
F	X_REVOLUT	Revolut	com.revolut.revolut
F	X_N26	N26	de.number26.android
F	X_WISE	Wise	com.transferwise.android
F	X_PAYPAL	PayPal	com.paypal.android.p2pmobile
F	X_HYPE	Hype	it.hype.app
F	X_SATISPAY	Satispay	com.satispay.customer
F	X_POSTEPAY	Postepay	posteitaliane.posteapp.apppostepay
F	X_BANCOPOSTA	BancoPosta	posteitaliane.posteapp.appbpol
F	X_SKRILL	Skrill	com.moneybookers.skrillpayments
F	X_TRADEREPUBLIC	Trade Republic	de.traderepublic.app
F	X_BINANCE	Binance	com.binance.dev
F	X_COINBASE	Coinbase	com.coinbase.android;org.toshi
F	X_CRYPTOCOM	Crypto.com	co.mona.android;com.crypto.exchange
F	X_BITPANDA	Bitpanda	com.bitpanda.bitpanda
F	X_YOUNG	Young Platform	com.youngplatform.exchange
F	X_KRAKEN	Kraken	com.kraken.invest.app
F	X_ETORO	eToro	com.etoro.openbook;com.etoro.wallet
F	X_WIDIBA	Banca Widiba	it.widiba.bol
F	X_ISYBANK	isybank	com.intesasanpaolo.isybank.mobile
F	X_BPS	Banca Popolare di Sondrio	it.popso.SCRIGNOapp
F	X_DEUTSCHE	Deutsche Bank	com.db.pbc.miabanca
F	X_ILLIMITY	illimity	com.illimity.mobile.rtl
F	X_IFIS	Banca Ifis	com.ifis.mobile.rtl;cedacri.mobile.bank.ifis
F	X_INBANK	Inbank (Casse Rurali e BCC del gruppo Cassa Centrale)	it.phoenixspa.inbank
F	X_RELAX	RelaxBanking (BCC del gruppo Iccrea)	it.relaxbanking;it.bcc.iccrea.mycartabcc
F	X_VOLKSBANK	Volksbank	it.volksbank.app;it.volksbank.android
F	X_SPARKASSE	Sparkasse	it.sparkasse.retail.mobile
F	X_DESIO	Banco Desio	it.cedacri.achille.desio.brianza;it.cedacri.hb3.desio.brianza;it.bancodesio.psd
F	X_GENERALI	Banca Generali	it.bancagenerali.mobile
F	X_FIDEURAM	Fideuram	com.fideuram.alfabetobanking;com.fideuram.phone
F	X_ALLIANZ	Allianz Bank	com.mediaengine.allianzbank
F	X_ETICA	Banca Etica	it.bancaetica.bank
F	X_ASTI	Banca di Asti	it.cedacri.achille.crasti
F	X_BDM	BdM Banca	it.cedacri.hb2.bpbari
F	X_BPPB	Banca Popolare di Puglia e Basilicata	it.bppb.mobile
F	X_BPPUGLIESE	Banca Popolare Pugliese	it.bppugliese.mobile
F	X_BAPS	Banca Agricola Popolare di Sicilia	it.bapr.mobile
F	X_RAVENNA	La Cassa di Ravenna	it.lacassa.ravenna.mobile
F	X_IMOLA	Banca di Imola	it.lacassa.imola.mobile
F	X_CIVIBANK	CiviBank	it.civibank.mobile
F	X_IBL	IBL Banca	it.cedacri.achille.ibl
F	X_VALSABBINA	Banca Valsabbina	cedacri.mobile.bank.valsabbina
F	X_CAMBIANO	Banca Cambiano	it.cambianonline.android
F	X_BPLAZIO	Banca Popolare del Lazio	it.bplazio.mobile
F	X_LAJATICO	Banca Popolare di Lajatico	it.cedacri.achille.lajatico
F	X_PROGETTO	Banca Progetto	it.cedacri.hb3.bancaprogetto
F	X_REALE	Banca Reale	it.bancareale.app
F	X_CHERRY	Cherry Bank	it.cherry.bank.nxtdigi
F	X_YAP	YAP	it.nexi.yap
F	X_AMEX	American Express	com.americanexpress.android.acctsvcs.it
F	X_COMPASS	Compass	it.compass.android.mycompass
F	X_AGOS	Agos	it.agos.app
F	X_SANTANDER	Santander Consumer Bank	it.santanderconsumerbank.appclienti
F	X_MOONEY	Mooney	com.sisal.sisalpay
F	X_TINABA	Tinaba	it.tinaba.app
F	X_BANCOMAT	BANCOMAT	it.bancomat.pay.user
F	X_KLARNA	Klarna	com.myklarnamobile
F	X_SCALAPAY	Scalapay	com.scalapay.scalapay_customer_app
F	X_BUNQ	bunq	com.bunq.android
F	X_QONTO	Qonto	eu.qonto.qonto
F	X_SUMUP	SumUp	com.sumup.pay
F	X_WESTERNUNION	Western Union	com.westernunion.moneytransferr3app.eu
F	X_PAYSAFECARD	paysafecard	at.paysafecard.android
R	com.anydesk.anydeskandroid	AnyDesk
R	com.teamviewer.quicksupport.market	TeamViewer QuickSupport
R	com.teamviewer.teamviewer.market.mobile	TeamViewer Remote Control
R	com.teamviewer.host.market	TeamViewer Host
R	com.carriez.flutter_hbb	RustDesk (non \xE8 sul Play Store: identificativo dal progetto pubblico)
R	com.sand.airdroid	AirDroid
R	com.sand.airmirror	AirMirror
R	com.sand.airsos	AirDroid Remote Support
R	it.nanosystems.Supremo	Supremo
R	it.nanosystems.supremo.host	Supremo Mobile Assist
R	com.entersoftware.iperiusremotedesktop	Iperius Remote
R	com.aomei.anyviewer	AnyViewer
P	ISP	com.intesasanpaolo.inbiz	Intesa Sanpaolo Inbiz
P	BPM	com.opentecheng.android.webank	Webank
P	BPM	com.bancobpm.youbusiness	YouBusiness App
P	BNL	it.bnl.apps.enterprise.hellobank	Hello bank!
P	BNL	it.bnl.apps.enterprise.bnlpay	BNL PAY
P	BPER	gruppo.bper.smart.mobile.banking	BPER Banca per tablet
P	BPER	it.gruppobper.smartbpercard	Smart BPER Card
P	UC	eu.unicredit.it.internet.tabletapp	UniCredit per tablet
P	ING	it.ingdirect.app	ING Italia (app precedente)
P	SEL	it.sella.sme	Smart Business Sella
P	CRE	com.CredemAziendeMobile	Credem Banca per imprese
P	CRE	com.EuroMobiliareMobile	Credem Euromobiliare PB
R	com.zoho.assist	Zoho Assist
R	com.zoho.assist.agent	Zoho Assist, app del cliente
R	com.microsoft.rdc.androidx	Microsoft Remote Desktop
R	com.splashtop.sos	Splashtop SOS
R	com.logmein.rescuemobile	LogMeIn Rescue
`),"")),lt("modello.tsv",ea(vt([`# Modello generato dal modulo addestramento. NON modificare a mano.
#bias	-3.7784
abbiamo	0.7897
abbiamo_inviato	0.1680
abbiamo_limitato	0.0973
abbiamo_rilevato	0.2578
abbiamo_sospeso	0.0831
abbiamo_visto	0.2044
abbraccio	-0.7438
abito	-0.1511
abito_pronto	-0.1511
accedere	-0.4530
accedere_xcodicex	-0.4530
accedi	0.3675
accedi_immediatamente	0.0501
accedi_qui	0.3047
accenda	0.1933
accenda_il	0.1933
accesso	0.1548
accesso_al	-0.2400
accesso_alla	-0.0649
accesso_anomalo	0.1692
accesso_dall	-0.2412
accesso_qui	0.2963
accesso_sara	0.0512
accesso_xcodicex	-0.0740
account	0.6218
account_amazon	0.0879
account_netflix	0.1132
account_paypal	0.2226
account_whatsapp	0.0838
accreditato	-0.1474
accreditato_sulla	-0.1474
accredito	-0.7559
accredito_pensione	-0.5132
accredito_stipendio	-0.5838
accredito_xlinkx	0.3323
accumulato	-0.1200
accumulato_xnumx	-0.1200
acqua	-0.0672
acqua_sara	-0.0672
addebito	0.0751
addebito_automatico	-0.0865
addebito_di	0.2562
addebito_su	-0.0921
adesso	0.7992
adesso_per	0.2889
affitto	-0.2969
affitto_entro	0.1183
agenzia	0.0578
agenzia_entrate	0.1658
agenzia_per	-0.1468
aggiorna	0.4702
aggiorna_dati	0.3236
aggiorna_il	0.1505
aggiornamento	0.0643
aggiuntivi	0.0980
aggiuntivi_xlinkx	0.0980
agisci	0.0508
agisci_subito	0.0508
ah	0.2303
ah_ho	0.2303
ai	0.0863
ai_familiari	0.0863
al	1.1125
al_deposito	0.1721
al_giorno	0.1188
al_link	0.5809
al_numero	0.7305
al_piu	0.1219
al_punto	-0.1642
al_seguente	0.2257
al_suo	0.0919
al_supermercato	-0.2360
al_telefono	0.2205
al_tuo	-0.3037
al_xdataorax	-0.5021
al_xnumx	-0.2208
al_xtelx	0.4872
alert	0.5646
alert_addebito	0.1172
alert_bonifico	0.3839
alert_pagamento	0.0670
all	-0.1122
all_impiegato	0.1048
all_indirizzo	-0.1888
alla	-0.1896
alla_riunione	-0.1954
alle	-1.0958
alle_xdataorax	-1.0324
alle_xnumx	-0.0871
amazon	0.1354
amazon_stato	0.0777
amici	0.4064
amministrazione	-0.1656
ancora	-0.2171
andata	-0.3102
andata_la	-0.3102
annulla	0.3983
annulla_al	0.1730
annulla_operazione	0.0766
annulla_qui	0.1523
annullamento	0.3145
annullare	0.5567
annullare_chiama	0.0687
annullare_contatta	0.2205
annullare_operazione	0.2140
annullare_telefona	0.0580
anomala	0.0797
anomala_di	0.0797
anomalo	0.1692
anomalo_sul	0.1197
anticipare	0.0750
anticipare_ximportox	0.0750
anticipo	0.1613
anticipo_di	0.1613
antifrode	0.6071
antifrode_della	0.2450
antifrode_di	0.2399
antifrode_stata	0.0696
anydesk	0.4147
anydesk_comunicarmi	0.1846
anydesk_condividere	0.1578
anydesk_darmi	0.0732
app	0.1687
app_da	-0.0684
app_della	0.3495
app_di	0.2463
app_xlinkx	-0.2080
appena_la	0.0656
applicazione	0.2807
applicazione_di	0.2807
appuntamento	-0.3042
appuntamento_con	-0.0536
appuntamento_dal	-0.0511
appuntamento_in	-0.1003
appuntamento_per	-0.1081
apra	0.3035
apra_app	0.1948
apra_home	0.1095
area	-0.3275
area_clienti	-0.3209
area_personale	0.0725
area_riservata	-0.0865
arriva	0.0715
arriva_adesso	0.2962
arriva_giovedi	-0.0744
arriva_oggi	-0.1163
arrivare	-0.2306
arrivato	0.1419
arrivato_il	0.3587
arrivato_per	0.2590
arrivato_puo	-0.1238
arrivato_scendi	-0.5555
arrivato_un	0.3975
arrivera	-0.4240
arrivera_entro	-0.2436
arrivera_per	-0.1888
asl	0.0661
asl_al	0.0534
aspettiamo	-0.1545
assistenza	0.3963
assistenza_remota	0.2463
assistenza_xtelx	0.1521
assisterla	0.4958
assisterla_deve	0.4958
atm	-0.0559
atm_di	-0.0559
attenzione	0.0952
attenzione_la	0.0696
attesa	0.5193
attesa_di	0.4140
attesa_per	0.1078
attivita	0.2433
attivita_insolita	0.1497
attivita_sospetta	0.0945
auguri	-0.8896
auguri_di	-0.2387
auguri_te	-0.2449
auto	-0.1468
auto_targata	-0.1468
autolettura	-0.1070
autolettura_del	-0.1070
automatico	-0.0865
automatico_il	-0.0865
autorizzare	-0.4433
autorizzare_il	-0.5008
autorizzare_operazione	0.0546
autorizzazione	0.3318
autorizzazione_di	0.0948
autorizzazione_per	0.1975
autostrade_pedaggio	0.0674
avuto	0.2100
avuto_un	0.2100
avviseremo	-0.0933
avviseremo_quando	-0.0933
avviso	0.8526
avviso_addebito	0.1451
avviso_bonifico	0.2253
avviso_di	0.1673
avviso_il	0.0611
avviso_la	0.2095
avviso_pagamento	0.0682
azione	0.1201
azione_immediata	0.1201
banca	0.5658
banca_abbiamo	0.0878
banca_chieda	0.0554
banca_ci	0.1484
banca_la	0.1948
banca_non	0.1010
banca_risultano	0.1011
banca_ritiri	0.0664
banco	0.1578
banco_bpm	0.1578
banking	0.2005
banking_la	0.1095
banking_se	0.0919
bar	-0.0869
bar_sport	-0.0869
bastano	0.4126
bastano_ximportox	0.4126
bianchi	-0.0700
biglietto	-0.2192
biglietto_nell	-0.2192
bisogno	0.1770
bisogno_che	-0.2360
bisogno_del	0.4133
bitcoin	0.5275
bitcoin_il	0.1438
bitcoin_profitti	0.2560
bitcoin_raddoppi	0.1306
blocca	0.2147
blocca_accesso	0.1220
blocca_ora	0.0743
bloccare	0.5323
bloccare_il	0.1630
bloccare_la	0.3715
bloccarlo	0.3498
bloccarlo_chiama	0.1821
bloccarlo_contatta	0.1333
bloccata	-0.0774
bloccata_la	-0.2436
bloccata_per	0.1682
bloccato	1.1089
bloccato_devi	0.1869
bloccato_in	0.1017
bloccato_riattivalo	0.1514
bloccato_richiesta	0.3353
bloccato_verifica	0.0549
bloccato_versa	0.2714
blocco	0.0736
bnl	0.1766
bnl_xcodicex	0.1113
bolletta	0.2145
bolletta_di	0.1812
bonifici	0.1409
bonifici_sospetti	0.1409
bonifico	-0.4638
bonifico_di	-0.4656
bonifico_in	-0.4663
bonifico_istantaneo	0.4740
bonifico_non	0.1331
bonifico_per	-0.4173
bonifico_su	0.0615
bonifico_ti	0.0889
bper	0.2097
bper_xcodicex	0.1178
bpm	0.1578
brava	0.2795
brava_persona	0.2795
brigadiere	0.1558
brigadiere_dei	0.0867
brigadiere_della	0.0695
buon	-0.4143
buon_compleanno	-0.4143
buonasera	0.2390
buonasera_la	0.1657
buonasera_sono	0.0740
buongiorno	-0.4155
buongiorno_abbiamo	0.0774
buongiorno_che	-0.2073
buongiorno_com	-0.0551
buongiorno_la	0.1933
buongiorno_le	-0.4854
buongiorno_parlo	0.3508
buongiorno_sono	-0.0720
buono	0.0945
buono_spesa	0.0945
caduto	0.3272
caduto_il	0.3272
calcetto	-0.1285
calcetto_vieni	-0.0501
cambiato	0.3636
cambiato_numero	0.3636
cambiato_operatore	-0.3589
cancella	0.3277
cancella_il	0.3277
capitale	0.4549
capitale_in	0.2520
capitale_senza	0.1765
carabinieri	0.1102
carabinieri_suo	0.1017
card	0.0856
card_da	0.0856
carta	-0.2899
carta_al	0.0672
carta_arrivera	-0.4240
carta_club	-0.1046
carta_fedelta	-0.1367
carta_per	0.1718
carta_qui	0.0742
carta_risulta	0.0526
carta_stata	0.0998
carta_stato	0.0704
carta_xcodicex	-0.6263
carta_xlinkx	0.2309
casa	-0.3934
casa_guadagna	0.1027
casa_puoi	0.0906
caso	-0.3610
caso_di	-0.3610
cauzione	0.6021
cauzione_di	0.6021
cellulare	0.7995
cellulare_ho	0.0699
cellulare_questo	0.1033
cellulare_rotto	0.4393
cellulare_ti	0.1911
cena	-0.5778
cena_fammi	-0.0735
cena_grazie	-0.1160
centrale	-0.0842
centrale_non	-0.0785
cercato	-0.0920
cercato_alle	-0.0920
che	0.3010
che_compare	0.1577
che_lavoro	0.2560
che_le	0.4937
che_ora	-0.3084
che_ti	-0.2360
check	-0.0820
check_in	-0.0820
chiama	-0.0966
chiama_il	-0.3506
chiama_prima	-0.2306
chiama_xtelx	0.4559
chiamarmi	0.3824
chiamarmi_rispondimi	0.1952
chiamarmi_scrivimi	0.1884
chiamata	-0.1196
chiamata_persa	-0.1196
chiamera	-0.1270
chiamera_prima	-0.1270
chiami_lo	-0.0647
chiamo	-0.4905
chiamo_dall	0.2450
chiamo_stasera	-0.4474
chiamo_tra	-0.2530
chiara	-0.1987
chieda	0.1906
chieda_un	0.1906
chiede	-0.3610
chiede_mai	-0.3610
chiuso	-0.1626
chiuso_dal	-0.1626
ci	-0.8511
ci_sei	-0.0978
ci_sentiamo	-0.4994
ci_sono	0.3737
ci_vediamo	-0.6416
ciao	-0.1221
ciao_abbiamo	0.0886
ciao_com	-0.1669
ciao_compra	-0.2346
ciao_ho	0.1187
ciao_mami	0.2774
ciao_mamma	-0.0838
ciao_papa	-0.0536
ciao_sei	-0.1444
ciao_sono	-0.2344
ciao_ti	0.3504
cifre	0.3930
classe	-0.1736
classe_vieni	-0.1076
clicca	0.3641
clicca_qui	0.2248
clicca_subito	0.1148
cliente	0.0507
cliente_la	0.1271
cliente_lo	-0.0652
clienti	-0.1009
clienti_scadenza	-0.1987
clienti_xtelx	0.1415
club	-0.1046
club_scopri	-0.0736
codice	0.5166
codice_che	0.8623
codice_di	-0.7793
codice_grazie	0.1219
codice_mandamelo	0.2201
codice_me	0.3648
codice_mi	0.2257
codice_otp	-0.1195
codice_per	-0.0560
codice_ritiro	-0.1068
codice_urgente	0.0763
codice_xcodicex	-0.4022
codice_xnumx	0.3930
codici	-0.3610
codici_password	-0.3610
collega	0.1987
collega_subito	0.1399
colletta	-0.2264
colletta_del	-0.2264
collezione	-0.1263
collezione_fino	-0.1263
c`,`om	-0.3102
com_andata	-0.3102
come	-0.1695
come_richiesto	-0.1247
commissione	0.3378
commissione_di	0.3378
compare	0.1577
compila	0.3277
compila_il	0.3277
compiti	0.1028
compiti_semplici	0.1028
compleanno	-0.4143
compleanno_di	-0.1093
compleanno_te	-0.0620
completa	0.1331
completa_la	0.1331
complimenti	0.2140
complimenti_hai	0.1204
complimenti_sei	0.0946
compra	-0.5100
compra_il	-0.5100
computer	0.1933
computer_la	0.1933
comune	0.0573
comunicare	-0.1070
comunicare_autolettura	-0.1070
comunicarlo	-0.7033
comunicarlo_nessuno	-0.7033
comunicarmi	0.4311
comunicarmi_il	0.4311
comunicazione	0.0987
comunicazione_urgente	0.0664
comunicazioni	0.4814
comunicazioni_che	0.1292
comunicazioni_urgenti	0.1385
con	0.2469
con_compiti	0.1028
con_documento	-0.1742
con_domiciliazione	-0.0677
con_giulia	0.1172
con_il	0.0829
con_la	0.3372
con_luca	0.0834
con_me	0.0821
con_nessuno	-0.3050
con_questo	0.3104
con_successo	-0.4666
con_urgenza	0.2662
con_xnumx	-0.1831
conad	-0.0672
condividere	0.6140
condividere_lo	0.6140
condividerlo	-0.5788
condividerlo_con	-0.5788
condizioni	-0.1336
condizioni_in	-0.1336
condominio	-0.2175
conferma_indirizzo	0.3051
conferma_la	0.0688
conferma_orario	-0.0832
conferma_per	0.2230
conferma_prenotazione	-0.3683
conferma_se	0.1925
conferma_tuoi	0.1065
conferma_xcodicex	-0.0527
confermata	-0.1307
confermata_per	-0.1307
confermato	-0.1081
confermato_per	-0.1081
confermi	0.3145
confermi_la	0.3145
congratulazioni	0.2497
congratulazioni_hai	0.0856
congratulazioni_il	0.0544
congratulazioni_sei	0.0732
consegna	-0.5405
consegna_codice	-0.0634
consegna_hai	-0.0502
consegna_prevista	-0.1930
consegnato	-0.0809
consegnato_per	0.1476
consulente	-0.0536
consulente_di	-0.0536
consumato	-0.1309
consumato_il	-0.0501
consumato_xnumx	-0.0818
contabilizzato	-0.0538
contabilizzato_il	-0.0538
contanti	0.3928
contanti_gioielli	0.1987
contatore	-0.1070
contatore_dal	-0.1070
contatta	0.4126
contatta_la	-0.0953
contatta_ora	0.0847
contatta_xtelx	0.4263
contattaci	0.1384
contattaci_oggi	0.0678
contattaci_subito	0.0710
contattare	0.5904
contattare_al	0.1219
contattare_con	0.2179
contattare_urgentemente	0.2581
contatti	0.0614
contatti_assistenza	0.0972
contatti_la	-0.1468
contatti_ufficio	0.0745
contatto	0.2964
contatto_al	0.0517
contatto_dal	0.2469
continuare	0.1575
continuare_usare	0.1575
conto	1.0267
conto_corrente	0.2577
conto_da	-0.3153
conto_di	0.1644
conto_dobbiamo	0.0814
conto_per	0.1078
conto_provvisorio	0.0748
conto_resti	0.1074
conto_se	0.1358
conto_sicuro	0.1768
conto_urgente	0.1919
contratto	0.0795
contratto_gas	0.0795
controlla	-0.2406
controlla_quando	-0.2406
coordinate	0.1336
corrente	0.2577
corrente_dobbiamo	0.1242
corrente_resti	0.0654
corrente_urgente	0.1636
corriere	-0.1270
corriere_ti	-0.1270
corso	0.3482
corso_italia	-0.1280
corso_vada	0.4661
cosi	-0.2530
cosi_te	-0.2530
costi	0.0980
costi_aggiuntivi	0.0980
costo	-0.4016
costo_ximportox	-0.4016
credito	-0.4666
credito_residuo	-0.4666
cripto	0.3104
cripto_il	0.1152
cripto_raddoppi	0.1857
crypto	0.1440
crypto_exchange	0.1440
cuore	-0.3476
cuore_un	-0.1966
cup	0.0848
cup_al	0.0643
curriculum	0.2044
curriculum_per	0.2044
da	-0.6925
da_anna	-0.0577
da_atm	-0.0559
da_casa	0.1928
da_chiara	-0.2241
da_giulia	-0.0501
da_iphone	-0.0806
da_marco	-0.0898
da_mario	-0.0805
da_paolo	-0.1538
da_pc	-0.0703
da_remoto	0.1607
da_ricevere	0.0833
da_samsung	-0.0894
da_xiaomi	-0.1722
da_ximportox	0.1790
da_xnumx	-0.0820
dai	-0.3323
dai_un	-0.3323
dal	0.2545
dal_numero	0.6157
dal_servizio	0.2469
dal_telefono	-0.2768
dal_xdataorax	-0.1626
dal_xnumx	-0.1070
dall	-0.1894
dall_amministrazione	-0.1656
dall_app	-0.0667
dalla	-0.2175
dalla_lista	-0.2175
dalle	-0.0977
dalle_xnumx	-0.0977
dallo	-0.1153
dallo_studio	-0.1153
dante	-0.0543
dante_ritiro	-0.0543
darmi	0.1577
darmi_il	0.1577
dati	0.2126
dati_al	0.0798
dati_della	-0.2181
dati_entro	0.0520
dati_qui	0.0968
dati_su	0.1123
dati_subito	0.0561
dazi	0.1670
dazi_doganali	0.1670
dei	-0.2355
dei_carabinieri	0.1102
dei_giga	-0.1309
dei_suoi	-0.2003
del	-0.9995
del_calcetto	-0.1285
del_codice	0.4133
del_condominio	-0.2175
del_contatore	-0.1070
del_conto	0.1078
del_mese	-0.1070
del_regalo	-0.3462
del_telefono	-0.3654
del_tuo	-0.2094
del_veicolo	0.0957
del_xdataorax	-0.3683
del_xnumx	-0.1068
dell	-0.8505
dell_ordine	-0.8505
della	-0.3257
della_carta	-0.1714
della_cena	-0.1147
della_classe	-0.1736
della_consegna	-0.1270
della_fattura	-0.2181
della_guardia	0.0672
della_polizia	0.0825
della_questura	0.1534
della_sua	0.2450
della_tua	-0.1309
delle	0.0619
delle_spese	0.2067
delle_xdataorax	-0.1831
denaro	0.2419
denaro_deve	0.0835
denaro_perso	0.1600
deposita	0.4706
deposita_ximportox	0.4706
deposito	0.2917
deposito_di	0.1214
deposito_per	0.1721
destino	0.2529
destino_volte	0.2529
dettagli	-0.7412
dettagli_dell	-0.6734
dettagli_su	-0.0719
dettare	0.0811
dettare_il	0.0811
deve	1.8440
deve_autorizzare	0.1751
deve_dettare	0.0811
deve_disporre	0.1261
deve_eseguire	0.0721
deve_fare	0.2324
deve_installare	0.5149
deve_scaricare	0.6475
devi	0.4638
devi_farmi	0.1538
devi_versare	0.3118
devo	0.2416
devo_pagare	0.2416
di	-0.1925
di_accesso	-0.0640
di_anna	-0.0586
di_arrivare	-0.2306
di_assistenza	0.2463
di_autorizzazione	0.2386
di_banca	0.0623
di_banco	0.0782
di_bnl	0.1643
di_bper	0.1092
di_contattare	0.4167
di_corso	-0.1280
di_cuore	-0.3476
di_domani	-0.0832
di_dove	0.4206
di_dubbio	-0.3610
di_fermo	0.1889
di_finanza	0.0672
di_fineco	0.1184
di_giovedi	-0.0561
di_giulia	-0.2268
di_intesa	0.0834
di_la	0.0502
di_lavoro	-0.5817
di_luca	-0.0915
di_marco	-0.1142
di_mediolanum	0.0722
di_mps	0.1241
di_novembre	-0.1186
di_ottobre	-0.1242
di_pagamento	0.3470
di_piazza	-0.1374
di_poste	0.0929
di_prelievo	0.3378
di_ritardo	-0.1831
di_ritiro	-0.1642
di_sblocco	0.3406
di_sicurezza	0.2813
di_spedizione	0.1707
di_trading	0.4421
di_trenitalia	-0.0731
di_un	0.0973
di_venerdi	-0.0817
di_verifica	-0.2591
di_via	-0.2113
di_ximportox	0.1106
dica	0.3720
dica_niente	0.0863
dica_nulla	0.2867
dici	0.2257
dici_il	0.2257
disabilitato	0.0515
disabilitato_entro	0.0515
disattivata	0.1535
disattivata_per	0.1535
disattivato	0.1188
disattivato_per	0.1188
disdire	-0.0647
disdire_chiami	-0.0647
disponibile	-0.2723
disponibile_accedi	0.1257
disponibile_clicca	0.1053
disponibile_compila	0.1562
disponibile_da	-0.0820
disponibile_nell	-0.3739
disponibili	-0.4016
disponibili_xnumx	-0.4016
disporre	0.1261
disporre_un	0.1261
disposto	-0.1086
disposto_il	-0.0631
distributore	-0.0632
distributore_xnumx	-0.0632
do	0.1336
do_io	0.1336
dobbiamo	0.2051
dobbiamo_intervenire	0.2051
documento	-0.2878
dogana	0.1017
dogana_per	0.1017
doganali	0.1670
doganali_aggiorna	0.0768
doganali_conferma	0.0616
domani	-0.3270
domani_nel	-0.1126
domani_tra	-0.1234
domani_xdataorax	-0.0602
domenica	-0.1388
domenica_quando	-0.1132
domiciliazione	-0.0677
dopo	-0.4994
dove	0.4206
dove_sei	0.4206
dubbio	-0.3610
dubbio_chiama	-0.3610
ef	-0.0543
ef_xnumx	-0.0543
effettuata	-0.4666
effettuata_con	-0.4666
effettuato	-0.1852
effettuato_costo	-0.2340
ehi	-0.3401
ehi_che	-0.1013
ehi_com	-0.0888
ehi_ho	0.1539
ehi_sei	-0.1650
ehi_sono	-0.1748
ehi_ti	0.2543
eliminato	0.4404
eliminato_aggiorna	0.0675
eliminato_riattivalo	0.2555
eliminato_verifica	0.1191
email	-0.6817
email_di	-0.1091
email_in	-0.3610
entrata	-0.6012
entrata_di	-0.6012
entrate	0.2070
entrate_al	0.0541
entrate_hai	0.0551
entro	1.5673
entro_il	-0.1742
entro_oggi	0.7209
entro_stasera	0.1968
entro_xnumx	0.9170
errore	0.3975
errore_mandamelo	0.2609
errore_me	0.1276
esami	-0.2003
esami_disponibile	-0.2003
eseguire	0.0721
eseguire_un	0.0721
eseguito	-0.0775
eseguito_il	-0.0775
essere	0.5798
essere_amici	0.4064
essere_consegnato	0.1476
estero	0.1425
estero_se	0.1425
evitare	0.6790
evitare_costi	0.0980
evitare_il	0.1681
evitare_la	0.0757
evitare_sanzioni	0.3193
exchange	0.1440
exchange_se	0.1440
fa	0.2529
fa_incontrare	0.2529
facebook	0.0580
fai	0.2560
famiglia	-0.3066
famiglia_un	-0.1809
familiari	0.0863
familiari_un	0.0863
fammi	-0.4916
fammi_sapere	-0.4916
fare	0.2324
fare_un	0.2324
farmacia	-0.3056
farmacia_centrale	-0.0842
fa`,`rmaco	-0.1238
farmaco_ordinato	-0.1238
farmi	0.2417
farmi_tu	0.0889
farmi_un	0.1538
fase	0.2766
fase_di	0.2766
fatto	-0.4173
fatto_il	-0.4173
fattura	-0.3281
fattura_che	-0.2181
fattura_di	-0.0865
fattura_disponibile	-0.1000
fattura_entro	0.0680
favore	-0.8224
favore_di	-0.3941
favore_urgente	0.0629
fedelta	-0.1964
fedelta_fino	-0.1367
fedelta_scopri	-0.1003
fermo	0.4504
fermo_al	0.1721
fermo_del	0.0957
fermo_prepari	0.1409
figlio	0.2100
figlio_ha	0.2100
filiale_di	-0.0847
filiale_osservera	-0.0792
filiale_un	0.2765
finanza	0.0672
finanza_suo	0.0641
fineco	0.2570
fineco_xcodicex	0.1129
finita	0.0656
fino	-0.3818
fino_al	-0.5021
fino_ximportox	0.1188
fiscale	0.1071
fiscale_di	0.0833
fondi	0.1675
fondi_richiesto	0.0812
fondi_serve	0.0867
fornitura	0.0910
fornitura_sara	0.0688
fortunato	0.1077
fortunato_vincitore	0.1077
fraudolente	0.3737
fraudolente_sul	0.3737
frode	0.3715
frode_deve	0.3715
frodi	0.0846
funziona	0.3953
funziona_mi	0.0569
funziona_puoi	0.1016
funziona_rispondimi	0.1411
funziona_scrivimi	0.1014
garantiti	0.3568
garantiti_in	0.2589
garantiti_ogni	0.0658
garantito	0.3637
garantito_in	0.1190
garantito_ogni	0.1571
garantito_senza	0.0892
garibaldi	-0.1590
garibaldi_il	-0.0840
garibaldi_ritiro	-0.0760
gas	0.0795
gas_sara	0.0551
gennaio	-0.0942
gennaio_la	-0.0512
gentile	0.4372
gentile_che	0.1548
gentile_cliente	0.0507
gentile_di	0.1637
gentile_paziente	-0.0687
gentile_possiamo	0.2347
gentile_socio	-0.0852
gh	-0.0543
gh_scade	-0.0543
giacenza	-0.1742
giacenza_presso	-0.1742
gift	0.0856
gift_card	0.0856
giga	-0.5249
giga_della	-0.1309
giga_disponibili	-0.4016
gioielli	0.1987
gioielli_passa	0.1987
giorni	0.0524
giorni_bastano	0.3081
giorni_deposita	0.1672
giorni_per	-0.3279
giorni_ti	0.1544
giorno	0.4599
giorno_con	0.1028
giorno_mettendo	0.1112
giorno_recensendo	0.1076
giorno_valutando	0.1450
giovedi	-0.3436
giovedi_ci	-0.0978
giovedi_nel	-0.0778
giovedi_xdataorax	-0.1443
girato	-0.1147
girato_la	-0.1147
giri	0.3884
giri_grazie	0.3369
giroconto	-0.0762
giroconto_di	-0.0762
giulia	-0.1362
gli	-0.1227
gli_occhiali	-0.1030
gratuito	-0.2094
gratuito_del	-0.2094
grazie	-0.3522
grazie_ancora	-0.2171
grazie_per	-0.2983
gruppo	-0.3008
gruppo_del	-0.1285
gruppo_della	-0.1736
guadagna	0.2593
guadagna_fino	0.0643
guadagna_ogni	0.1962
guadagnare	0.2050
guadagnare_fino	0.0551
guadagnare_ogni	0.1509
guadagni	0.3502
guadagni_devi	0.1120
guadagni_richiesta	0.0685
guadagni_versa	0.1716
guai	0.1030
guai_devo	0.1030
guardia	0.0672
guardia_di	0.0672
guido	0.4951
guido_io	0.4951
ha	0.3406
ha_avuto	0.2100
ha_un	0.0856
hai	-0.5279
hai_accumulato	-0.1200
hai_bisogno	-0.2360
hai_consumato	-0.1309
hai_pagato	0.1088
hai_ricevuto	-0.7893
hai_richiesto	0.7391
hai_un	0.1441
hai_vinto	0.2054
hai_visto	-0.2234
hai_xnumx	-0.3279
hanno	0.2091
hanno_rubato	0.2091
ho	0.4783
ho_bisogno	0.4133
ho_cambiato	0.3636
ho_cercato	-0.0920
ho_fatto	-0.4173
ho_girato	-0.1147
ho_inviato	-0.1850
ho_mandato	0.1043
ho_perso	0.3635
ho_preso	-0.2589
ho_rotto	0.4875
ho_sbagliato	0.5851
ho_trovato	-0.5151
ho_un	0.0790
home	0.2005
home_banking	0.2005
hotel	-0.0660
hotel_del	-0.2112
hotel_inizia	0.0536
hotel_rispondi	0.0634
iban	0.4629
iban_ti	0.1344
identita	0.3967
identita_ho	0.2351
identita_mi	0.0886
idraulico	-0.1959
idraulico_arriva	-0.1959
il	0.4925
il_blocco	0.0736
il_bonifico	-0.5009
il_brigadiere	0.1558
il_capitale	0.4549
il_cellulare	0.3635
il_codice	0.4338
il_computer	0.1933
il_conto	0.1072
il_corriere	-0.1270
il_denaro	0.1600
il_destino	0.2529
il_farmaco	-0.1238
il_fermo	0.0957
il_fortunato	0.1077
il_link	0.1057
il_maresciallo	0.1474
il_mercato	-0.2651
il_metodo	0.1505
il_microfono	0.2417
il_mio	0.4907
il_modulo	0.3277
il_numero	-0.3808
il_pane	-0.5100
il_passaporto	-0.0832
il_pin	0.2625
il_premio	0.2048
il_preventivo	-0.1850
il_problema	0.2976
il_referto	-0.2003
il_rendimento	0.3637
il_reso	-0.1917
il_rimborso	0.1367
il_rinnovo	-0.1468
il_servizio	0.2975
il_tecnico	-0.2144
il_telefono	1.0170
il_vecchio	0.3277
il_xdataorax	-1.4767
il_xnumx	-0.0501
immediata	0.1201
immediata_entro	0.0684
immediata_per	0.0523
immediatamente	0.2459
immediatamente_qui	0.0555
immediatamente_su	0.1228
immediatamente_tramite	0.0569
impiegato	0.1048
impiegato_un	0.1048
importanti	0.2178
importanti_comunicazioni	0.2178
improprio	0.2092
improprio_chiama	0.0667
improprio_contatta	0.0653
improprio_contatti	0.0714
in	0.7983
in_attesa	0.5193
in_banca	0.1599
in_bitcoin	0.5275
in_casa	-0.3713
in_caso	-0.3610
in_consegna	-0.2456
in_corso	0.4778
in_cripto	0.3104
in_dogana	0.1017
in_entrata	-0.6012
in_farmacia	-0.2222
in_fase	0.2766
in_filiale	0.1906
in_giacenza	-0.1742
in_linea	0.2536
in_negozio	-0.5116
in_online	-0.0820
in_piu	0.1088
in_sicurezza	0.0650
in_stato	0.1889
in_uscita	0.6626
in_xnumx	0.6265
incidente	0.2100
incidente_deve	0.1360
incidente_prepari	0.0540
incompleto	0.1907
incompleto_aggiorna	0.0551
incompleto_conferma	0.1163
incontrare	0.2529
incontrare_le	0.2529
indagine	0.4778
indagine_in	0.4778
indirizzo	0.1849
indirizzo_al	0.0784
indirizzo_entro	0.1171
indirizzo_incompleto	0.1907
indirizzo_qui	0.1111
indirizzo_registrato	-0.1888
info_condizioni	-0.1336
info_il	0.1122
inizia	0.0886
inizia_subito	0.0886
iniziare	0.4126
inoltrare	0.1045
inoltrare_grazie	0.0514
insolita	0.1497
insolita_al	0.0892
insoluto	0.2404
insoluto_di	0.2404
instagram	0.1023
instagram_stato	0.0591
installare	0.5149
installare_anydesk	0.1949
installare_app	0.1251
installare_applicazione	0.1089
installare_teamviewer	0.0881
intervenire	0.2051
intervenire_adesso	0.2051
intesa	0.1094
intesa_sanpaolo	0.1094
investendo	0.5275
investendo_in	0.5275
investimento	0.3104
investimento_in	0.3104
inviato_il	-0.1850
inviato_per	0.1680
io	0.9502
io_le	0.1336
io_passo	0.7827
iphone_il	-0.0806
irregolare	0.0806
ispettore	0.1095
ispettore_della	0.0961
istantaneo	0.4740
istantaneo_entro	0.0567
istantaneo_su	0.1089
istantaneo_urgente	0.0524
istituto	-0.0997
istituto_non	-0.0997
italia	-0.0690
italia_il	-0.1280
la	-0.3255
la_bolletta	-0.1987
la_carta	-0.1096
la_chiamo	0.2450
la_colletta	-0.2264
la_collezione	-0.1263
la_consegna	-0.1930
la_contatto	0.2469
la_fattura	-0.1000
la_filiale	-0.0792
la_frode	0.3715
la_guido	0.4951
la_nostra	0.3372
la_notifica	0.3145
la_nuova	-0.4240
la_partita	-0.2234
la_pizza	-0.4866
la_polizza	-0.1468
la_preghiamo	0.2068
la_quota	-0.1147
la_riguardano	0.1292
la_sede	0.2675
la_sospensione	0.0757
la_spedizione	-1.1939
la_sua	0.6862
la_tua	0.2699
la_verifica	0.1970
la_visita	-0.3102
lavori	-0.3306
lavoro	0.1379
lavoro_ci	-0.2898
lavoro_da	0.3514
lavoro_fai	0.2560
lavoro_part	0.1124
lavoro_ti	-0.2932
le	0.3765
le_abbiamo	0.1680
le_arriva	0.2962
le_arrivato	0.2590
le_coordinate	0.1336
le_do	0.1336
le_ho	-0.4027
le_mando	0.0738
le_persone	0.2529
le_ricordiamo	-0.0920
le_scrivo	-0.4854
le_xnumx	-0.2580
legale	0.1675
legale_recuperiamo	0.1675
lei	0.1095
leonardo	-0.0752
leonardo_ho	-0.0801
li	-0.1132
li_rido	-0.1132
libero	-0.3684
libero_stasera	-0.3684
like	0.1112
like_rispondi	0.0758
limitata	0.0954
limitata_per	0.0954
limitato	0.1942
limitato_la	0.0786
limitato_per	0.0978
linea	0.3549
linea_con	0.0821
linea_verra	0.0672
link	0.7860
link_xlinkx	0.7860
lista	-0.2175
lista_del	-0.2175
lo	0.2368
lo_giri	0.3884
lo_puoi	0.1045
lo_salvi	-0.2530
lo_schermo	0.2474
lo_studio	-0.2405
luca	-0.0600
luca_ho	-0.1822
luca_perdonami	0.1690
lunedi	-0.1133
ma	0.2795
ma_sembri	0.2795
mai	-0.3610
mai_codici	-0.3610
mami	0.2774
mami_il	0.1475
mamma	-0.3265
mamma_hai	-0.0513
mamma_ho	0.2705
mamma_il	0.1754
mamma_mi	-0.3389
mamma_questo	-0.4481
mamma_sono	0.0701
mancata	0.1925
mancata_verifica	0.1925
mancato	0.3665
mancato_aggiornamento	0.0643
mancato_pagamento	0.3043
mandamelo	0.4801
mandamelo_grazie	0.2743
mandamelo_urgente	0.1662
mandami	0.1152
mandami_un	0.1152
mandarmi	0.4171
mandarmi_ximportox	0.4171
mandato	0.1043
mandato_per	0.2240
mandato_soldi	-0.1204
mando	0.3127
mando_iban	0.3127
marco	-0.1231
marco_scusa	0.1040
maresciallo	0.1474
maresciallo_della	0.1374
mario	-0.0700
mario_bianchi	-0.0700
me	0.5708
me_apra	0.0614
me_lo	0.4907
mediolanum	0.0861
mediola`,`num_xcodicex	0.0596
mercato	-0.2651
mercato_sospeso	-0.2651
mercoledi	-0.2408
mercoledi_xdataorax	-0.2408
mese	-0.1070
metodo	0.1505
metodo_di	0.1505
mettendo	0.1112
mettendo_like	0.1112
mettere	0.0650
mettere_in	0.0650
mi	0.3259
mi_caduto	0.3272
mi_conferma	-0.0832
mi_dai	-0.3323
mi_deve	0.0811
mi_dici	0.2257
mi_funziona	0.1576
mi_hanno	0.2091
mi_presti	-0.4866
mi_puoi	0.0750
mi_serve	0.3544
mi_servono	0.2933
mi_si	-0.3654
microfono	0.2417
microfono_non	0.2417
milano	-0.1054
milano_viaggia	-0.1054
minuti	-0.4255
minuti_di	-0.1831
mio	0.4907
mio_cellulare	0.4393
mio_codice	0.3587
mio_numero	-0.5817
mio_nuovo	0.4841
modulo	0.3277
modulo_per	0.2855
motivi	0.0777
motivi_di	0.0777
movimenti	0.2172
movimenti_sul	0.2172
mps	0.1264
multa	0.0713
municipale	0.0963
negozio	-0.5116
negozio_fino	-0.2034
nei	0.1030
nei_guai	0.1030
nel	-0.4090
nel_pomeriggio	-0.3632
nell	-0.5797
nell_app	-0.2192
nell_area	-0.3739
nella	0.1600
nella_truffa	0.1600
nemmeno	-0.3154
nemmeno_un	-0.3154
nessuno	-0.8093
nessuno_in	0.2765
nessuno_nemmeno	-0.3154
netflix	0.2419
netflix_stato	0.0633
netflix_verra	0.1659
nexi	0.1896
nexi_rilevata	0.0559
niente	0.0863
niente_ai	0.0863
nipote	0.1889
nipote_in	0.1889
nome	0.1477
non	1.3262
non_chiamarmi	0.3824
non_chiede	-0.3610
non_comunicarlo	-0.7033
non_condividerlo	-0.5788
non_dica	0.3720
non_funziona	0.2417
non_hai	0.7391
non_mi	0.1576
non_pagate	0.1707
non_parli	0.2765
non_posso	0.2405
non_puo	0.1476
non_riattacchi	0.1950
non_ricevere	-0.2097
non_riconosci	0.2141
non_riesco	0.0863
non_saldato	0.0615
non_stato	0.0619
nonna	-0.3386
nonna_hai	-0.0648
nonna_mi	-0.2247
nostra	0.3372
nostra_piattaforma	0.3372
nostri	0.0893
nostri_uffici	0.0893
notifica	0.3217
notifica_annullamento	0.3145
novembre	-0.1186
novembre_di	-0.1186
nulla	0.2867
nulla_all	0.1048
nulla_nessuno	0.1828
numero	1.7117
numero_cancella	0.3277
numero_dalla	-0.2175
numero_di	-0.5817
numero_il	0.0827
numero_ma	0.0908
numero_mandami	0.0884
numero_nuovo	0.6157
numero_perche	-0.3589
numero_pero	0.0577
numero_salva	0.1712
numero_salvalo	0.8158
numero_sbagliato	0.8472
numero_scrivimi	0.1353
numero_sul	-0.7241
numero_ti	0.3587
numero_xtelx	0.5605
nuova	-0.4240
nuova_carta	-0.4240
nuovo	0.7711
nuovo_accesso	-0.4068
nuovo_non	0.0863
nuovo_numero	0.4841
nuovo_salva	0.1569
nuovo_salvalo	0.3175
nuovo_scrivimi	0.1167
occhiali	-0.1030
occhiali_sono	-0.1030
offerta	-0.5249
offerta_effettuato	-0.2340
offerta_si	-0.2532
oggi	1.2494
oggi_al	0.1604
oggi_app	0.1576
oggi_dal	0.0863
oggi_nel	-0.1736
oggi_per	0.1220
oggi_su	0.0730
oggi_tra	-0.1102
oggi_xlinkx	0.4724
ogni	0.5911
ogni_giorno	0.3455
ogni_settimana	0.2503
online_disponibile	-0.0820
online_guadagna	0.0542
online_puoi	0.0586
operativita	0.1078
operativita_del	0.1078
operatore	-0.6268
operatore_antifrode	0.2399
operatore_ci	-0.1078
operatore_della	-0.3154
operatore_ti	-0.2516
operazione	0.6224
operazione_clicca	0.1176
operazione_contatti	0.0675
operazione_dall	0.1751
operazione_di	-0.1200
operazione_ho	0.0901
operazione_mi	0.1086
operazione_qui	0.0739
operazioni	0.3737
operazioni_fraudolente	0.3737
ora	0.7060
ora_ci	-0.3084
ora_il	0.0626
ora_per	0.1248
ora_qui	0.0831
ora_su	0.1897
ora_xlinkx	0.1174
orario	-0.1617
orario_di	-0.0832
orario_ridotto	-0.0792
ordinato	-0.1238
ordinato_arrivato	-0.1238
ordine	-1.6798
ordine_xcodicex	-0.8730
ordine_xtelx	-0.8473
ore	0.3722
ore_per	0.0515
ore_prima	-0.0820
ore_su	0.2066
ore_xdataorax	-0.3179
ore_xlinkx	0.5227
osservera	-0.0792
osservera_orario	-0.0792
otp	-0.3375
otp_xcodicex	-0.3375
ottobre	-0.1944
ottobre_di	-0.1242
ottobre_la	-0.0722
pacco	-0.3029
pacco_bloccato	0.0838
pacco_fermo	0.0556
pacco_in	-0.1013
pacco_non	0.0938
pacco_pronto	-0.1297
pacco_stato	-0.3027
paga	0.3444
paga_ora	0.2410
paga_ximportox	0.0592
pagamento	0.8270
pagamento_con	-0.0677
pagamento_delle	0.2067
pagamento_di	0.1982
pagamento_ho	0.0892
pagamento_mi	0.0670
pagamento_qui	0.0910
pagamento_rifiutato	0.0856
pagamento_scaduto	0.1051
pagamento_sospetto	0.0745
pagare	0.2416
pagare_affitto	0.1183
pagare_una	0.1257
pagarla	0.0809
pagarla_tu	0.0809
pagate	0.1707
pagate_conferma	0.1286
pagato	0.1373
pagato_ximportox	0.1088
pagopa	0.0583
pane	-0.5100
pane_per	-0.5100
paolo	-0.0523
paolo_rossi	-0.0523
papa	-0.2924
papa_hai	-0.1203
papa_il	0.1180
papa_mi	-0.1060
papa_questo	-0.1346
parla	0.1558
parla_il	0.1558
parlare	0.2405
parlare_rispondimi	0.0911
parlare_scrivimi	0.1501
parli	0.2765
parli_con	0.2765
parlo	0.3508
parlo_con	0.3508
part	0.1124
part_time	0.1124
partita	-0.2234
passa	0.1987
passa_un	0.1987
passaggio	-0.3323
passaggio_stasera	-0.3323
passaporto	-0.0832
passaporto_confermato	-0.0832
passare	-0.4254
passare_ritirarlo	-0.4254
passera	-0.2144
passera_domani	-0.0926
passera_oggi	-0.0979
passo	0.7827
passo_confermi	0.3145
passo_deve	0.1751
passo_passo	0.7827
passo_xlinkx	0.0848
password	-0.1979
password_per	-0.1405
password_pin	-0.2220
paypal	0.3803
paypal_stato	0.2740
paypal_verra	0.0916
paziente	-0.0687
pc	-0.0703
pc_windows	-0.0703
pedaggi	0.1587
pedaggi_italia	0.0587
pedaggi_pedaggio	0.0985
pedaggio	0.3269
pedaggio_insoluto	0.2404
pedaggio_non	0.0902
pensione	-0.5132
pensione_di	-0.5132
per	1.8450
per_accedere	-0.4530
per_affitto	-0.4173
per_annullare	0.5567
per_assisterla	0.4958
per_attivita	0.0945
per_autorizzare	-0.6167
per_bloccare	0.5323
per_bloccarlo	0.3498
per_cena	-0.3137
per_comunicazioni	0.2667
per_continuare	0.1575
per_dazi	0.1670
per_disdire	-0.0647
per_email	-0.2181
per_errore	0.3975
per_evitare	0.6790
per_favore	-0.5100
per_il	-0.7317
per_importanti	0.2178
per_indirizzo	0.1907
per_iniziare	0.4126
per_la	-0.7084
per_lavori	-0.3306
per_mancata	0.1925
per_mancato	0.3665
per_mettere	0.0650
per_milano	-0.1054
per_motivi	0.0777
per_non	-0.2097
per_posta	-0.1888
per_procedere	0.1367
per_proteggere	0.0835
per_ricevere	0.3323
per_riceverlo	0.2309
per_riscattarlo	0.2422
per_risolvere	0.2976
per_ritirare	0.3502
per_ritirarlo	-0.3279
per_sbaglio	0.4411
per_sbloccare	0.1072
per_sicurezza	0.2312
per_sms	0.7094
per_spese	0.1707
per_telefono	-0.3610
per_titolari	-0.1367
per_un	0.5459
per_una	0.2152
per_verificare	0.3388
per_xnumx	-0.4413
perche	-0.3589
perche_ho	-0.3589
perdonami	0.4590
perdonami_numero	0.4590
pero	0.5511
pero_sei	0.5511
persa	-0.1196
persa_alle	-0.1196
perso	0.5204
perso_il	0.3635
perso_nella	0.1600
persona	0.2795
persona_che	0.0879
persona_di	0.0848
persona_possiamo	0.1081
personale	0.0725
personale_se	0.0725
persone	0.1179
persone_di	0.1737
persone_possiamo	0.0662
persone_venerdi	-0.0669
piattaforma	0.3372
piattaforma_di	0.3372
piazza	-0.1374
piazza_dante	-0.0543
piazza_garibaldi	-0.0840
pin_della	0.2625
pin_per	-0.2220
piu_compila	0.0626
piu_presto	0.1219
piu_sms	-0.2097
pizza	-0.4866
pizza_ci	-0.1552
pizza_grazie	-0.2054
poco	-0.2530
poco_cosi	-0.2530
polizia	0.1778
polizia_municipale	0.0963
polizia_postale	0.0825
polizza	-0.1468
polizza_auto	-0.1468
pomeriggio	-0.3632
pomeriggio_serve	-0.2860
pomeriggio_ti	-0.0778
porti	-0.1218
porti_un	-0.1171
posizione	0.0806
posizione_risulta	0.0806
possiamo	0.5637
possiamo_essere	0.4064
possiamo_recuperare	0.1620
posso	0.2405
posso_parlare	0.2405
posta	-0.1888
posta_all	-0.1888
postale	-0.0921
postale_di	-0.1742
postale_suo	0.0819
poste	0.1240
poste_xcodicex	0.0744
posteinfo	0.1408
posteinfo_riscontrato	0.0647
pranzo	-0.1132
pratica	0.1223
pratica_suo	0.1136
prega	0.2126
prega_di	0.2126
preghiamo	0.2068
preghiamo_di	0.2068
prelevamento	-0.1002
prelevamento_di	-0.1002
prelievo	0.7111
prelievo_bloccato	0.7902
prelievo_di	0.1328
premi	-0.1736
premi_in	-0.1736
premio	0.2373
premio_entro	0.0800
premio_fedelta	0.0537
premio_per	0.1255
prenda	-0.2360
prenda_qualcosa	-0.2360
prenotazione	-0.4889
prenotazione_confermata	-0.1307
prenotazione_hotel	-0.2112
prenotazione_treno	-0.0529
prenotazione_volo	-0.0625
prepari	0.1987
prepari_contanti	0.1987
presente	0.0664
presente_una	0.0664
preso	-0.2589
preso_una	-0.2589
presso	-0.3359
presso_ufficio	-0.1742
presti	-0.4866
presti_ximportox	-0.4866
presto	0.0999
presto_la	0.0747
preventivo	-0.1850
prevista	-0.1930
prevista_domani	-0.11`,`29
prevista_oggi	-0.0736
prima	-0.4454
prima_della	-0.1270
prima_di	-0.2306
prima_xlinkx	-0.0708
problema	0.3964
problema_deve	0.2976
problema_devo	0.0790
procedere	0.1367
procedere_con	0.1367
prodotti	0.1076
prodotti_rispondi	0.0752
profilo	0.7418
profilo_instagram	0.0905
profilo_netflix	0.1291
profilo_paypal	0.1585
profilo_scade	0.0600
profilo_spid	0.0508
profilo_stato	0.0891
profitti	0.3568
profitti_sono	0.3568
promemoria	-0.1137
promemoria_appuntamento	-0.0893
promo	-0.2450
promo_weekend	-0.2450
pronti	-0.1030
pronti_puo	-0.1030
pronto	-0.3148
pronto_al	-0.1642
pronto_puo	-0.1511
proteggere	0.0835
proteggere_il	0.0835
proteggi	0.0601
proteggi_subito	0.0601
provvisorio	0.0748
provvisorio_le	0.0748
punti	-0.2185
punti_carta	-0.1046
punti_fedelta	-0.1151
punti_xnumx	-0.0997
punto	-0.1642
punto_di	-0.1642
puo	-0.5984
puo_comunicare	-0.1070
puo_essere	0.1476
puo_passare	-0.4254
puo_verificare	-0.2181
puoi	0.7083
puoi_anticipare	0.0750
puoi_farmi	0.0889
puoi_guadagnare	0.2050
puoi_inoltrare	0.1045
puoi_mandarmi	0.4171
puoi_pagarla	0.0809
qualcosa	-0.2360
qualcosa_al	-0.2360
qualcuno	-0.3713
qualcuno_in	-0.3713
quando	-0.5312
quando_puoi	-0.2406
quando_sara	-0.0933
quando_vengo	-0.1132
quando_vuole	-0.0893
questo	0.4014
questo_il	-0.0953
questo_investimento	0.3104
questo_numero	0.3277
questura	0.1534
questura_suo	0.1526
qui	1.7830
qui_devi	0.1538
qui_mi	0.2933
qui_per	0.5001
qui_puoi	0.4171
qui_su	0.2513
qui_xlinkx	0.2287
quicksupport	0.2244
quicksupport_condividere	0.1103
quota	-0.1147
quota_della	-0.1147
raccomandata	-0.1742
raccomandata_in	-0.1742
raddoppi	0.4549
raddoppi_il	0.4549
recensendo	0.1076
recensendo_prodotti	0.1076
recuperare	0.1620
recuperare_tuoi	0.1620
recuperiamo	0.3256
recuperiamo_il	0.1600
recuperiamo_tuoi	0.1675
referto	-0.2003
referto_dei	-0.2003
regalo	-0.3462
registrato	-0.1888
regolarizza	0.2058
regolarizza_per	0.1416
regolarizza_subito	0.0653
remota	0.2463
remota_comunicarmi	0.0942
remota_condividere	0.1229
remoto	0.1607
remoto_guadagna	0.1041
remoto_puoi	0.0571
rendimento	0.3637
rendimento_garantito	0.3637
residuo	-0.4666
residuo_ximportox	-0.4666
reso	-0.1917
reso_dell	-0.1917
restera	-0.1626
restera_chiuso	-0.1626
resti	0.2536
resti_in	0.2536
restituisco	0.0835
restituisco_tutto	0.0835
retro	-0.4324
retro_della	-0.4324
ri	0.0824
ri_al	0.0790
riattacchi	0.1950
riattacchi_apra	0.1595
riattiva	0.1472
riattiva_ora	0.0834
riattivalo	0.4982
riattivalo_entro	0.1914
riattivalo_qui	0.2503
riattivalo_subito	0.0586
ricarica	-0.4666
ricarica_di	-0.2002
ricarica_telefonica	-0.2710
riceverai	-0.1091
riceverai_una	-0.1091
ricevere	0.2037
ricevere_accredito	0.3323
ricevere_piu	-0.2097
ricevere_richiesta	0.0582
riceverlo	0.2309
riceverlo_sulla	0.2309
ricevuto	-0.7893
ricevuto_un	-0.7893
richiami	0.0502
richiami_con	0.0502
richiamo	-0.0920
richiamo_tra	-0.0920
richiesta	0.5963
richiesta_la	-0.1213
richiesta_un	0.2167
richiesta_una	0.5165
richiesto	0.8718
richiesto_annulla	0.3242
richiesto_blocca	0.3641
richiesto_il	0.0737
richiesto_la	-0.1247
richiesto_proteggi	0.0601
richiesto_un	0.2044
riconosci	0.2141
riconosci_operazione	0.2141
ricorda	-0.1858
ricorda_che	-0.1858
ricordiamo	-0.1152
ricordiamo_appuntamento	-0.1152
rido	-0.0610
rido_domenica	-0.1132
rido_tutto	0.0517
ridotto	-0.0792
ridotto_il	-0.0792
riesco	0.0863
riesco_puoi	0.0682
rifiutato	0.0856
riguardano	0.1292
rilevata	0.1424
rilevata_un	0.1184
rilevato	0.4334
rilevato_attivita	0.0754
rilevato_strani	0.2172
rilevato_un	0.1467
rimanga	0.2205
rimanga_al	0.2205
rimborso	0.4883
rimborso_bolletta	0.3854
rimborso_fiscale	0.0833
rimborso_xlinkx	0.1367
rinnovano	-0.0844
rinnovano_il	-0.0844
rinnovata	-0.1717
rinnovata_costo	-0.1717
rinnovo	-0.3746
rinnovo_offerta	-0.2340
riscatta	0.0798
riscatta_subito	0.0798
riscattarlo	0.2422
riscattarlo_xlinkx	0.2422
rischi	0.2981
rischi_bastano	0.0723
rischi_deposita	0.1562
rischi_ti	0.0704
riscontrato	0.0878
riscontrato_attivita	0.0746
riscossione	0.0835
riscossione_al	0.0723
riservata	-0.0865
riservata_addebito	-0.0865
risolvere	0.2976
risolvere_il	0.2976
risparmi	0.1460
risparmi_deve	0.0650
risparmi_sul	0.0816
rispondi	0.2722
rispondi_oggi	0.1543
rispondi_si	0.2869
rispondi_stop	-0.2097
rispondimi	0.4249
rispondimi_solo	0.4249
risulta	0.3341
risulta_irregolare	0.0806
risulta_limitata	0.0954
risulta_un	0.1117
risulta_una	0.0542
risultano	0.1409
risultano_bonifici	0.1409
ritardo	-0.1831
ritira	0.2048
ritira_il	0.2048
ritirare	0.3502
ritirare_tuoi	0.3502
ritirarlo	-0.7504
ritirarlo_in	-0.3065
ritirarlo_quando	-0.0893
ritiri	0.1954
ritiri_contanti	0.1954
ritiro	-0.4239
ritiro_entro	-0.1742
ritiro_hai	-0.0806
ritiro_xcodicex	-0.1068
riunione	-0.2127
roma	-0.1204
roma_il	-0.0919
rossi	-0.0869
rossi_ho	-0.0518
rotto	0.5560
rotto_ho	0.2004
rotto_il	0.4875
rotto_lo	-0.3654
rotto_questo	0.2040
rubato	0.2091
rubato_il	0.2091
sabato	-0.1558
salda	0.1418
salda_qui	0.1256
saldato	0.0615
saldato_di	0.0615
saldi	-0.1146
saldi_fino	-0.1146
saldo	-0.1057
saldo_punti	-0.0997
salva	0.3277
salva_questo	0.3277
salvalo	1.1312
salve	0.2252
salve_la	0.1340
salve_sono	0.0920
salvi	-0.2530
samsung	-0.0894
samsung_il	-0.0894
sanitario	0.0604
sanitario_al	0.1010
sanpaolo	0.1094
sanzioni	0.3193
sanzioni_xlinkx	0.2488
sapere	-0.4916
sapere_se	-0.1948
sara	0.1171
sara_disattivata	0.1535
sara_disattivato	0.1188
sara_sospesa	-0.0672
sara_spedito	-0.0933
sbagliato	1.4127
sbagliato_il	0.1709
sbagliato_ma	0.1896
sbagliato_numero	0.5851
sbagliato_pero	0.4943
sbaglio	0.4411
sbaglio_un	0.4411
sblocca	0.2289
sblocca_immediatamente	0.0524
sblocca_la	0.1410
sbloccare	0.1072
sbloccare_il	0.1072
sblocco	0.3406
sblocco_di	0.3406
scade	-0.3101
scade_gennaio	-0.0512
scade_il	-0.1468
scade_oggi	0.1056
scade_ottobre	-0.0722
scade_tra	-0.0901
scadenza	-0.1987
scadenza_xdataorax	-0.1987
scaduto	0.1051
scaduto_compila	0.0535
scaricare	0.6475
scaricare_anydesk	0.2204
scaricare_app	0.1217
scaricare_applicazione	0.1721
scaricare_teamviewer	0.1366
scendi	-0.5555
schermo	0.2474
schermo_del	-0.3654
sconto	-0.1068
sconto_del	-0.1068
scopri	-0.1736
scopri_premi	-0.1736
scrivici	0.1527
scrivici_oggi	0.0845
scrivici_subito	0.0687
scrivimi	0.7681
scrivimi_qui	0.6838
scrivimi_su	0.0903
scrivo	-0.4544
scrivo_dal	0.2491
scrivo_dall	-0.3707
scrivo_dallo	-0.1153
scrivo_per	-0.2264
scusa	0.9085
scusa_ho	0.0879
scusa_numero	0.3939
scusa_sei	0.3016
scusa_ti	0.1866
se	1.0476
se_arrivato	-0.1948
se_non	1.0414
se_sospetti	0.2092
seconda	-0.2589
seconda_sim	-0.2589
sede	0.2675
sede_ta	0.0584
seguente	0.2257
seguente_iban	0.1118
seguente_link	0.1153
segui	-0.9172
segui_la	-0.9172
seguo	0.2921
seguo_io	0.2921
sei	0.4917
sei_anna	0.0819
sei_gentile	0.5511
sei_il	0.1077
sei_libero	-0.3684
sei_luca	0.1603
sei_marco	0.1178
sei_paolo	0.1177
sei_sara	0.0791
sei_tu	-0.2072
selezionato	0.2597
selezionato_per	0.2597
sembri	0.2795
sembri_una	0.2795
semplici	0.1028
semplici_rispondi	0.0738
sentiamo	-0.4994
sentiamo_dopo	-0.4994
senza	0.2981
senza_rischi	0.2981
serve	0.2757
serve_codice	0.1829
serve_qualcuno	-0.3713
serve_solo	0.2609
serve_subito	0.1126
serve_un	0.0629
servizio	0.6066
servizio_antifrode	0.1077
servizio_clienti	0.2237
servizio_completa	0.1011
servizio_gratuito	-0.2094
servizio_pedaggi	0.1008
servizio_sanitario	0.1064
servizio_sicurezza	0.2469
servono	0.2933
servono_ximportox	0.2933
settimana	0.2503
settimana_deposita	0.1496
settimana_ti	0.0681
si	-0.3080
si_prega	0.2126
si_ricorda	-0.1858
si_rinnovano	-0.0844
si_rinnovata	-0.1717
si_rotto	-0.3654
si_xlinkx	0.0715
sicurezza	0.7903
sicurezza_condividere	0.2253
sicurezza_deve	0.1059
sicurezza_di	0.3711
sicurezza_la	0.0599
sicurezza_le	0.0582
sicurezza_suoi	0.0650
sicurezza_xcodicex	-0.1751
sicuro	0.1768
sicuro_le	0.0957
sim	-0.2589
sim_ci	-0.1030
sim_ti	-0.1564
sms	0.1408
sms_email	-0.3610
sms_il	0.2625
sms_la	0.1627
sms_rispondi	-0.2097
socio	-0.0852
socio_lo	-0.0504
soldi	0.1069
soldi_del	-0.1204
soldi_richiesto	0.0745
soldi_serve	0.0880
soldi_tornano	0.0656
sollecito	0.1419
sollecito_il	0.0517
sollecito_la	0.0907
solo	0.6853
solo_il	0.1337
solo_qui	0.4249
solo_un	0.1285
`,`sono	0.5060
sono_arrivato	-0.5555
sono_garantiti	0.3568
sono_il	0.1474
sono_nei	0.1030
sono_operazioni	0.3737
sono_pronti	-0.1030
sono_un	0.3472
sospensione	0.0757
sospesa	0.1465
sospesa_dalle	-0.0672
sospesa_la	0.0584
sospesa_per	0.1152
sospeso	0.3065
sospeso_per	-0.1500
sospeso_riattivalo	0.0671
sospeso_verifica	0.2516
sospetta	0.0945
sospetti	0.3482
sospetti_in	0.1409
sospetti_un	0.2092
sospetto	0.0745
sospetto_di	0.0745
spedito	-0.3649
spedito_hai	-0.1449
spedizione	-0.8863
spedizione_fermo	0.0994
spedizione_non	0.1999
spedizione_stato	-0.1558
spedizione_xcodicex	-0.3723
spedizione_xtelx	-0.5480
spesa	0.0743
spesa_da	0.0945
spese	0.3746
spese_di	0.3746
spetta	0.2053
spetta_un	0.2053
spid	0.0608
sport	-0.0869
sport_non	-0.0515
sportello	-0.1100
sportello_chieda	0.1354
sportello_di	-0.2465
sportello_xnumx	-0.1081
sposti	0.0816
sposti_risparmi	0.0816
stasera	-1.0875
stasera_grazie	-0.1745
stasera_vengo	-0.1511
stata	0.1466
stata_bloccata	-0.0774
stata_richiesta	0.1291
stata_sospesa	0.1004
stato	0.4721
stato_consegnato	-0.2289
stato_di	0.1889
stato_lei	0.0619
stato_limitato	0.0978
stato_selezionato	0.2597
stato_sospeso	0.3917
stato_spedito	-0.2741
stato_temporaneamente	0.2282
stato_tu	-0.2556
stipendio	-0.5838
stipendio_di	-0.5838
stop	-0.2097
strani	0.2172
strani_movimenti	0.2172
studio	-0.1877
studio_legale	0.1675
studio_restera	-0.1626
su	0.1967
su_bar	-0.0516
su_conto	-0.0921
su_crypto	0.1440
su_tua	-0.0762
su_tutta	-0.1263
su_un	0.1697
su_whatsapp	0.4502
su_xlinkx	0.0508
su_zalando	-0.0735
sua	0.8665
sua_agenzia	-0.1468
sua_banca	0.2450
sua_carta	0.2411
sua_identita	0.3388
sua_password	0.1627
sua_posizione	0.0806
sua_utenza	0.1227
subito	1.6905
subito_adesso	0.0587
subito_al	0.2282
subito_entro	0.1321
subito_il	0.0678
subito_per	0.1357
subito_qui	0.2054
subito_su	0.0852
subito_urgente	0.1459
subito_xlinkx	0.1553
successo	-0.4666
successo_credito	-0.4666
sul	0.1485
sul_conto	0.0816
sul_gruppo	-0.3008
sul_retro	-0.4324
sul_suo	0.7335
sul_tuo	0.1358
sulla_carta	-0.1917
sulla_tua	0.2309
suo	1.2786
suo_abito	-0.1511
suo_appuntamento	-0.1081
suo_consulente	-0.0536
suo_conto	0.7412
suo_denaro	0.0835
suo_figlio	0.2100
suo_home	0.0919
suo_nipote	0.1889
suo_nome	0.1477
suo_ordine	0.0835
suo_profilo	0.0797
suo_tempestivo	0.0517
suoi	-0.1341
suoi_esami	-0.2003
suoi_risparmi	0.0650
supermercato	-0.2702
supermercato_fammi	-0.0770
supermercato_grazie	-0.1119
ta	0.0824
ta_ri	0.0824
tanti	-0.3422
tanti_auguri	-0.3422
targata	-0.1468
targata_ef	-0.0543
targata_xy	-0.0587
tari	0.0654
tassa	0.3406
tassa_di	0.3406
te	-0.6688
te_famiglia	-0.3066
te_li	-0.1132
te_lo	-0.2530
teamviewer	0.2244
teamviewer_quicksupport	0.2244
tecnico	-0.2144
tecnico_passera	-0.2144
telefona	0.1214
telefona_al	0.1214
telefonica	-0.2710
telefonica_di	-0.2710
telefono	0.5851
telefono_accenda	0.1372
telefono_apra	0.0836
telefono_di	-0.3654
telefono_ho	0.4547
telefono_nuovo	0.0863
telefono_questo	0.1792
telefono_sms	-0.3610
tempestivo	0.0517
tempestivo_contatto	0.0517
temporaneamente	0.2282
temporaneamente_bloccato	0.2282
ti_arrivato	0.7520
ti_aspettiamo	-0.1233
ti_avviseremo	-0.0933
ti_chiama	-0.2306
ti_chiamera	-0.1270
ti_chiamo	-0.7365
ti_ho	0.1138
ti_mando	0.2416
ti_prenda	-0.2360
ti_restituisco	0.0835
ti_richiamo	-0.0920
ti_rido	0.0517
ti_seguo	0.2921
ti_spetta	0.2053
time	0.1124
time_online	0.1124
titolari	-0.1367
titolari_carta	-0.1367
token	0.0883
tornano	0.0656
tornano_appena	0.0656
torno	-0.3137
torno_per	-0.3137
tra	-0.6842
tra_le	-0.2580
tra_poco	-0.2530
tra_xnumx	-0.1814
traccia	-0.5872
traccia_il	-0.5872
trading	0.4421
trading_il	0.1064
trading_profitti	0.0915
trading_raddoppi	0.1408
trading_richiesta	0.0849
tramite	0.1057
tramite_il	0.1057
transazione	0.1652
transazione_anomala	0.0797
transazione_di	0.0867
trenitalia	-0.1153
trenitalia_non	-0.0981
treno	-0.2342
treno_del	-0.0529
treno_delle	-0.1831
tributi	0.0673
tributi_al	0.0577
trovato	-0.5151
trovato_il	-0.5151
truffa	0.1600
truffa_richiesto	0.0726
truffa_serve	0.0880
tu	-0.2858
tu_blocca	-0.1635
tu_chiama	0.1507
tu_il	0.0889
tu_leonardo	-0.0801
tu_luca	-0.1822
tu_paolo	-0.0518
tu_ti	0.0809
tua	0.3143
tua_app	-0.0684
tua_area	0.0725
tua_banca	0.0995
tua_carta	0.2327
tua_filiale	-0.0953
tua_fornitura	0.0910
tua_identita	0.0688
tua_linea	0.1037
tua_offerta	-0.2991
tua_richiesta	-0.0762
tua_spedizione	0.1971
tuo	-0.3580
tuo_accesso	0.0715
tuo_account	0.6181
tuo_codice	-0.3734
tuo_conto	-0.1061
tuo_contratto	0.0795
tuo_curriculum	0.2044
tuo_istituto	-0.0997
tuo_numero	-0.5151
tuo_operatore	-0.2094
tuo_ordine	-0.9703
tuo_pacco	-0.3029
tuo_prelievo	0.7902
tuo_profilo	0.6649
tuo_saldo	-0.0997
tuo_token	0.0738
tuo_treno	-0.1831
tuoi	0.7704
tuoi_dati	0.1065
tuoi_fondi	0.1675
tuoi_guadagni	0.3502
tuoi_soldi	0.1620
tutta	-0.1263
tutta_la	-0.1263
tutto	0.1344
tutto_domani	0.0517
uffici	0.0685
ufficio	0.3017
ufficio_al	0.0547
ufficio_antifrode	0.2761
ufficio_frodi	0.0846
ufficio_postale	-0.1742
ufficio_riscossione	0.0835
ufficio_servizio	0.0815
ultimo	0.2581
ultimo_avviso	0.1180
ultimo_sollecito	0.1419
un	1.9598
un_abbraccio	-0.7438
un_accesso	0.1331
un_anticipo	0.1613
un_autorizzazione	0.0948
un_azione	0.1201
un_bonifico	0.1137
un_buono	0.0945
un_codice	0.8346
un_collega	0.1987
un_conto	0.2263
un_deposito	0.1214
un_documento	-0.1171
un_favore	0.0629
un_incidente	0.2100
un_indagine	0.4778
un_iphone	0.1228
un_ispettore	0.1095
un_lavoro	0.4599
un_operatore	-0.0748
un_pagamento	0.1591
un_passaggio	-0.3323
un_pedaggio	0.0902
un_premio	0.0537
un_problema	0.1025
un_rimborso	0.2871
un_suo	0.0517
un_uso	0.2092
un_whatsapp	0.1152
una	1.6741
una_brava	0.2795
una_cauzione	0.6021
una_commissione	0.3378
una_comunicazione	0.0664
una_email	-0.1091
una_fattura	0.0680
una_gift	0.0856
una_multa	0.0713
una_pratica	0.1223
una_seconda	-0.2589
una_tassa	0.3406
una_transazione	0.1792
unicredit	0.0523
urgente	1.1157
urgente_devo	0.0629
urgentemente	0.2581
urgentemente_la	0.0926
urgentemente_ufficio	0.1276
urgenti	0.1385
urgenza	0.2662
urgenza_al	0.0502
urgenza_la	0.1016
urgenza_ufficio	0.0859
usare	0.1575
usare_il	0.1575
uscita	0.6626
uscita_di	0.1802
uscita_per	0.2764
uscita_se	0.0753
uscita_sul	0.1409
uso	0.2092
uso_improprio	0.2092
utenza	0.1567
utenza_stato	0.0511
vada	0.4661
vada_allo	0.3074
vada_in	0.1599
valido	-0.4642
valido_per	-0.3168
valido_xnumx	-0.1498
valutando	0.1450
valutando_hotel	0.1450
vecchio	0.3277
vediamo	-0.6416
vediamo_casa	-0.2195
vediamo_sabato	-0.1176
veicolo	0.0957
veicolo_xlinkx	0.0957
venerdi	-0.1477
venerdi_alle	-0.0669
venerdi_xdataorax	-0.0817
vengo	-0.2489
vengo_cena	-0.1511
vengo_pranzo	-0.1132
verifica	0.6429
verifica_di	0.5775
verifica_entro	0.3173
verifica_finita	0.0656
verifica_ora	0.0938
verifica_per	0.1685
verifica_qui	0.1533
verifica_riattiva	0.1035
verifica_su	0.0523
verifica_subito	0.0877
verifica_valido	-0.1943
verifica_xcodicex	-0.1595
verificare	0.1217
verificare_dati	-0.2181
verificare_la	0.3388
verra	0.6664
verra_disabilitato	0.0515
verra_eliminato	0.4404
verra_sospesa	0.1152
verra_sospeso	0.0690
versa	0.4499
versa_una	0.4499
versare	0.3118
versare_una	0.3118
verso	0.1993
verso_estero	0.1425
verso_un	0.0582
via	-0.2113
via_garibaldi	-0.0760
via_roma	-0.0919
viaggia	-0.1831
viaggia_con	-0.1831
vieni	-0.1954
vieni_alla	-0.1954
vincitore	0.1077
vincitore_di	0.1077
vinto	0.2054
vinto_un	0.1545
vinto_una	0.0514
visita	-0.3586
visto_il	0.2044
visto_la	-0.2234
volo	-0.0625
volo_del	-0.0625
volte	0.2529
volte_fa	0.2529
vuole	-0.0893
weekend	-0.2450
weekend_in	-0.0602
weekend_per	-0.0779
weekend_su	-0.1081
whatsapp	0.6816
whatsapp_al	0.1143
whatsapp_qui	0.1152
whatsapp_stato	0.0781
windows	-0.0703
windows_il	-0.0703
xcodicex	-2.5682
xcodicex_il	-0.2475
xcodicex_la	-0.0929
xcodicex_non	-0.8093
xcodicex_per	-0.7922
xcodicex_qui	-0.5918
xcodicex_riceverai	-0.0744
xcodicex_scade	-0.2014
xcodicex_se	0.6274
xcodicex_stata	-0.2436
xcodicex_su	-0.3156
xcodicex_valido	-0.0513
xdataorax	-2.8757
xdataorax_acqua	-0.0672
xdataorax_addebito	-0.0921
xdataorax_alle	-0.7459
xdataorax_biglietto	-0.2192
xdataorax_check	-0.0820
xdataorax_c`,`on	-0.1742
xdataorax_contatti	-0.1468
xdataorax_dettagli	-0.0719
xdataorax_il	-0.2651
xdataorax_info	-0.1336
xdataorax_numero	-0.2094
xdataorax_ore	-0.3179
xdataorax_pagamento	-0.0677
xdataorax_per	-0.4481
xdataorax_porti	-0.1171
xdataorax_se	-0.4068
xdataorax_sportello	-0.1081
xdataorax_ti	-0.1245
xdomx	-0.0692
xiaomi	-0.1722
xiaomi_il	-0.1722
ximportox	0.9387
ximportox_accedi	0.1666
ximportox_accreditato	-0.1474
ximportox_adesso	0.2049
ximportox_al	0.2414
ximportox_allo	-0.2465
ximportox_annulla	0.0766
ximportox_contattaci	0.1384
ximportox_da	-0.7266
ximportox_disponibile	0.0940
ximportox_effettuata	-0.4666
ximportox_entro	0.2952
ximportox_favore	-0.3941
ximportox_giga	-0.4016
ximportox_il	-0.0747
ximportox_in	1.0937
ximportox_oggi	0.4706
ximportox_paga	0.2875
ximportox_per	-0.0720
ximportox_presso	-0.1234
ximportox_regolarizza	0.2058
ximportox_rispondi	0.1983
ximportox_ritira	0.1408
ximportox_salda	0.1418
ximportox_sblocca	0.1410
ximportox_scrivici	0.1527
ximportox_se	0.0890
ximportox_su	-0.1478
ximportox_subito	0.3032
ximportox_ti	0.0750
ximportox_urgente	0.1635
ximportox_verifica	0.0632
ximportox_verso	0.1425
xlinkx	2.8272
xnumx	-0.9061
xnumx_al	-0.1070
xnumx_alle	-0.0672
xnumx_cifre	0.3930
xnumx_dei	-0.1309
xnumx_del	-0.1070
xnumx_gh	-0.0543
xnumx_giorni	0.0524
xnumx_in	-0.1438
xnumx_le	-0.2580
xnumx_minuti	-0.4255
xnumx_ore	0.7008
xnumx_per	-0.1260
xnumx_persone	-0.1307
xnumx_punti	-0.2185
xnumx_serve	-0.0780
xnumx_ti	-0.1522
xnumx_zt	-0.0587
xpremiumx	0.4220
xtelx	0.4741
xtelx_entro	0.4384
xtelx_il	-0.4781
xtelx_ora	0.3364
xtelx_per	0.6990
xtelx_qui	-0.9730
xtelx_se	0.1151
xtelx_servizio	-0.2094
xtelx_su	-0.3065
xtelx_subito	0.2636
xtelx_ti	-0.0670
xy	-0.0587
xy_xnumx	-0.0587
zalando	-0.0962
zalando_non	-0.0865
zt	-0.0587
zt_scade	-0.0587
`]),"")),lt("registro.tsv",ea(vt([`# Generato da tools/genera_registro.py dall'Official List. NON modificare a mano.
I	ISP	Intesa Sanpaolo S.p.A.	Intesa Sanpaolo;Inbiz	com.latuabancaperandroid	intesasanpaolo.com
I	UC	UniCredit S.p.A.	UniCredit	com.unicredit	unicredit.it;unicredit.eu
I	BPM	Banco BPM S.p.A.	Banco BPM;YouWeb;YouApp;Webank	com.lynxspa.bancopopolare	bancobpm.it
I	BPER	BPER Banca S.p.A.	BPER	it.gruppobper.ams.android.bper	bper.it;gruppobper.it
I	MPS	Banca Monte dei Paschi di Siena S.p.A.	Banca MPS	it.copergmps.rt.pf.android.sp.bmps	mps.it
I	CA	Cr\xE9dit Agricole Italia S.p.A.	Cr\xE9dit Agricole Italia;Nowbanking	it.caitalia.apphub	credit-agricole.it
I	BNL	Banca Nazionale del Lavoro S.p.A.	BNL BNP Paribas;Hello bank!	it.bnl.apps.banking	bnl.it;bnlmail.com
I	PI	Poste Italiane S.p.A. (BancoPosta, Postepay)	Poste Italiane;BancoPosta;Postepay;PosteID	com.posteitaliane.spim	poste.it;posteitaliane.it
I	FIN	FinecoBank S.p.A.	Fineco	com.fineco.it	finecobank.com
I	MED	Banca Mediolanum S.p.A.	Mediolanum;SelfyConto	com.mediolanum.android.fullbanca	bancamediolanum.it;mediolanum.it
I	FND	Findomestic Banca S.p.A.	Findomestic	com.beeweeb.findomestic	findomestic.it;findomestic.com
I	BUD	buddy UniCredit (UniCredit S.p.A.)	buddy UniCredit;buddybank;buddy	eu.unicredit.internet.buddybank	buddybank.com;buddyunicredit.it
I	ING	ING Bank N.V. Milan Branch	ING Italia;ING Direct;ING Bank	it.ing.banking	ing.it
I	SEL	Banca Sella S.p.A.	Banca Sella	com.sella.BancaSella	sella.it
I	CRE	Credito Emiliano S.p.A.	Credem;Credito Emiliano	com.CredemMobile	credem.it
I	NEX	Nexi Payments S.p.A.	Nexi	it.icbpi.mobile	nexi.it
I	MBP	Mediobanca Premier S.p.A.	Mediobanca Premier;CheBanca!	com.vipera.chebanca	mediobancapremier.com
N	ISP	N001	+39800303303	Assistenza clienti privati e banca online; blocco carte, GeoControl	Italia (numero verde, fisso e cellulare)	E	Banca
N	ISP	N002	+390118019200	Assistenza clienti privati e banca online; blocco carte dall'estero	Estero (a pagamento)	N	Banca
N	ISP	N003	+39800312316	Assistenza clienti portale Inbiz (imprese)	Italia (numero verde)	E	Banca
N	ISP	N004	+80010020200	Assistenza Inbiz dall'estero (numero verde internazionale, solo da alcuni Paesi)	Estero (solo Paesi elencati)	E	Banca
N	ISP	N005	+390116286640	Assistenza Inbiz dagli altri Paesi (a pagamento)	Estero	N	Banca
N	UC	N006	+39800575757	Servizio Clienti Privati e Famiglie; blocco carte di debito	Italia (numero verde)	N	Banca
N	UC	N007	+390233408973	Servizio Clienti Privati; blocco carte di debito dall'estero	Estero	N	Banca
N	UC	N008	+39800323285	Informazioni per chi non \xE8 ancora cliente (privati)	Italia (numero verde)	N	Banca
N	UC	N009	+39800078777	Blocco carte di credito e prepagate (anche aziendali)	Italia (numero verde)	N	Banca
N	UC	N010	+390458064686	Blocco carte di credito e prepagate dall'estero	Estero	N	Banca
N	UC	N011	+39800290915	Blocco carte buddy	Italia (numero verde)	N	Banca
N	UC	N012	+390286814900	Blocco carte buddy dall'estero	Estero	N	Banca
N	UC	N013	+39848880088	Servizio Clienti Imprese, Banca via Internet (tariffa ripartita)	Italia	N	Banca
N	UC	N014	+390233408967	Servizio Clienti Imprese, Banca via Internet da estero e cellulari	Estero e cellulari	N	Banca
N	UC	N015	+39848690300	Servizio Clienti Imprese, Banca via Internet CBI	Italia	N	Banca
N	UC	N016	+390458064628	Banca via Internet CBI da estero e cellulari	Estero e cellulari	N	Banca
N	UC	N017	+39800881177	Informazioni per chi non \xE8 ancora cliente (imprese)	Italia (numero verde)	N	Banca
N	UC	N018	+39800710710	Servizio Clienti Private Banking; blocco carte Private/Wealth	Italia (numero verde)	N	Banca
N	UC	N019	+390233408963	Servizio Clienti Private Banking dall'estero	Estero	N	Banca
N	UC	N020	+39199100952	Contact Center Corporate Banking	Italia	N	Banca
N	UC	N021	+390458064646	Contact Center Corporate Banking dall'estero	Estero	N	Banca
N	UC	N022	+39199240007	Call Center UC Trade Finance Gate	Italia	N	Banca
N	UC	N023	+390458064655	Call Center UC Trade Finance Gate dall'estero	Estero	N	Banca
N	UC	N024	+39800151616	Blocco carte CartaSi/Nexi	Italia	N	Terzo (Nexi)
N	UC	N025	+390234980020	Blocco carte CartaSi/Nexi dall'estero	Estero	N	Terzo (Nexi)
N	UC	N026	+39800207167	Blocco carte BankAmericard	Italia	N	Terzo
N	UC	N027	+390432744106	Blocco carte BankAmericard dall'estero	Estero	N	Terzo
N	UC	N028	+39800393939	Blocco carte Diners	Italia	N	Terzo (Diners)
N	UC	N029	+390232162656	Blocco carte Diners dall'estero	Estero	N	Terzo (Diners)
N	UC	N030	+390672900347	Blocco carte American Express	Italia	N	Terzo (American Express)
N	BPM	N031	+39800024024	Assistenza clienti e Banca Telefonica YouCall	Italia	N	Banca
N	BPM	N032	+390243371234	Assistenza clienti e YouCall dall'estero	Estero	N	Banca
N	BPM	N033	+39800822056	Blocco carte di debito (Bancomat, PagoBancomat, Maestro) e prepagate	Italia	N	Terzo (centrale blocco carte interbancaria)
N	BPM	N034	+390260843768	Blocco carte di debito dall'estero	Estero	N	Terzo (centrale blocco carte interbancaria)
N	BPM	N036	+39800207167	Blocco MasterCard Debit, Be1, Business Prepaid, Cartimpronta	Italia	N	Terzo
N	BPM	N037	+390432744106	Blocco MasterCard Debit, Be1, Cartimpronta dall'estero	Estero	N	Terzo
N	BPM	N038	+39800151616	Blocco carte Nexi	Italia	N	Terzo (Nexi)
N	BPM	N039	+390234980020	Blocco carte Nexi dall'estero	Estero	N	Terzo (Nexi)
N	BPER	N040	+390594242	Servizio Clienti, consulenti online, assistenza e blocco carte, blocco internet banking	Italia ed estero	U	Banca
N	BPER	N041	+39026262	Assistenza Corporate Banking (B:Digital Corporate)	Italia ed estero	N	Banca
N	BPER	N042	+39800921136	Assistenza Corporate Banking (CBI)	Italia	N	Banca
N	BPER	N043	+390432744316	Assistenza Corporate Banking (CBI) dall'estero	Estero	N	Banca
N	BPER	N044	+39800151616	Assistenza blocco carte Nexi	Italia	N	Terzo (Nexi)
N	BPER	N045	+390234980020	Assistenza blocco carte Nexi dall'estero	Estero	N	Terzo (Nexi)
N	MPS	N047	+39800414141	Informazioni su prodotti e servizi	Italia (numero verde)	N	Banca
N	MPS	N048	+390577382999	Informazioni su prodotti e servizi dall'estero	Estero	N	Banca
N	MPS	N049	+39800603030	Assistenza Digital Banking e apertura online Conto MPS Mio	Italia	N	Banca
N	MPS	N050	+390577382948	Assistenza Digital Banking dall'estero	Estero	N	Banca
N	MPS	N051	+39800027760	Assistenza informativa mutui ai privati (MPS Mutuo In Linea)	Non indicato	N	Banca
N	MPS	N052	+39800992100	Blocco Carta Montepaschi (credito) e Montepaschi Debit Mastercard	Italia	N	Da accertare (banca o gestore carte)
N	MPS	N053	+390234980176	Blocco Carta Montepaschi dall'estero	Estero	N	Da accertare (banca o gestore carte)
N	MPS	N054	+39800822056	Blocco carte di debito, prepagate e credito Revolving/Option	Italia	N	Terzo (Centrale Allarme Interbancario)
N	MPS	N055	+390260843768	Blocco carte di debito e prepagate dall'estero	Estero	N	Terzo (Centrale Allarme Interbancario)
N	MPS	N056	+390672900347	Blocco carte American Express	Italia ed estero	N	Terzo (American Express)
N	MPS	N057	+39800986865	Blocco carte prepagate Quickard	Italia	N	Da accertare
N	MPS	N058	+390496989702	Blocco carte prepagate Quickard dall'estero	Estero	N	Da accertare
N	CA	N059	+39800771100	Servizio Clienti, assistenza trading online, informazioni sui disconoscimenti	Italia	N	Banca
N	CA	N060	+390652799440	Servizio Clienti dall'estero	Estero	N	Banca
N	CA	N061	+390652799445	Numero che pu\xF2 comparire quando il Servizio Clienti chiama il cliente	In uscita	U	Banca
N	CA	N062	+39800775544	Assistenza App e Home Banking, privati e piccole imprese; CA Corporate Banking	Italia	N	Banca
N	CA	N063	+390521914555	Assistenza App e Home Banking dall'estero	Estero	N	Banca
N	CA	N064	+39800771188	Assistenza aziende Nowbanking Corporate	Italia	N	Banca
N	CA	N066	+39800151616	Blocco carte di debito Visa/Mastercard, EasyPlus e carte di credito Nexi	Ita`,`lia	N	Terzo (Nexi)
N	CA	N067	+390234980020	Blocco carte Visa/Mastercard e Nexi dall'estero (esclusi USA)	Estero	N	Terzo (Nexi)
N	CA	N068	+18004736896	Blocco carte Visa/Mastercard e Nexi dagli USA	USA	N	Terzo (Nexi)
N	CA	N069	+39800822056	Blocco carta di debito BANCOMAT, EasyCash, CartaConto	Italia	N	Terzo (centrale blocco carte interbancaria)
N	CA	N070	+390260843768	Blocco BANCOMAT, EasyCash, CartaConto dall'estero	Estero	N	Terzo (centrale blocco carte interbancaria)
N	CA	N071	+39800116233	Assistenza tecnica POS CSE	Italia	N	Terzo (CSE)
N	CA	N072	+3902345448	Assistenza POS Nexi	Italia	N	Terzo (Nexi)
N	CA	N073	+39800088292	Assicurazioni: assistenza, denunce e informazioni sui sinistri	Italia	N	Da accertare (compagnia assicurativa)
N	CA	N074	+390287310199	Assicurazioni dall'estero	Estero	N	Da accertare (compagnia assicurativa)
N	BNL	N075	+39060060	Servizio Relazioni con la Clientela, tutti i clienti BNL; blocco carta e blocco canali diretti	Italia ed estero	N	Banca
N	BNL	N076	+390688829999	Clienti Hello bank!	Italia ed estero	N	Banca
N	BNL	N077	+3906700700	Clienti Private Banking & Wealth Management	Italia ed estero	N	Banca
N	BNL	N078	+390689484444	Clienti Business	Italia ed estero	N	Banca
N	BNL	N079	+39060202	Clienti Corporate	Italia ed estero	N	Banca
N	PI	N080	+39800003322	Servizi finanziari BancoPosta e Postepay: assistenza, blocco carte, internet banking, App	Italia (gratuito)	N	Banca
N	PI	N081	+390645263322	Servizi finanziari BancoPosta e Postepay: assistenza e blocco carte	Italia ed estero	N	Banca
N	PI	N082	+39800851166	Blocco carte BancoPosta Classica, Oro, CREDit-easy	Italia	N	Da accertare (emittente della carta)
N	PI	N083	+390432744109	Blocco carte BancoPosta Classica, Oro, CREDit-easy dall'estero	Estero	N	Da accertare (emittente della carta)
N	PI	N084	+39800822056	Blocco carte BancoPosta Ricaricabile e BancoPosta Pi\xF9	Italia	N	Terzo (centrale blocco carte interbancaria)
N	PI	N085	+390260843768	Blocco carte BancoPosta Ricaricabile e Pi\xF9 dall'estero	Estero	N	Terzo (centrale blocco carte interbancaria)
N	PI	N086	+390432744255	Contestazioni di addebito BancoPosta Classica, CREDit-easy, Oro	Non indicato	N	Da accertare
N	PI	N087	+39800397206	Contestazioni BancoPosta Ricaricabile (da fisso)	Italia, da fisso	N	Da accertare
N	PI	N088	+390230352001	Contestazioni BancoPosta Ricaricabile (da mobile)	Italia, da mobile	N	Da accertare
N	PI	N089	+390672900347	Blocco carta American Express	Italia	N	Terzo (American Express)
N	PI	N090	+390672280735	Contestazioni carta American Express	Non indicato	N	Terzo (American Express)
N	PI	N091	+390645263893	Reset password SPID (PosteID)	Italia ed estero	N	Banca
N	PI	N092	+390697797777	Assistenza identit\xE0 digitale SPID	Italia ed estero	N	Banca
N	PI	N093	+39800316181	Poste Vita	Italia (gratuito)	N	Banca
N	PI	N094	+39800131811	Poste Assicura	Italia (gratuito)	N	Banca
N	FIN	N095	+39800525252	Customer Care e blocco carta	Italia, da telefono fisso	N	Banca
N	FIN	N096	+390228992899	Customer Care e blocco carta da cellulare ed estero; richiamata \xABTi telefoniamo\xBB	Cellulare ed estero	U	Banca
N	FIN	N097	+390230575859	Servizi automatici per titolari di conto trading	Non indicato	N	Banca
N	FIN	N098	+393399941888	Servizio Info SMS (solo SMS in ingresso; la banca risponde via SMS o chiamata)	SMS	N	Banca
N	MED	N099	+39800107107	Banking Center; blocco conti e internet banking	Italia (numero verde gratuito)	N	Banca
N	MED	N100	+390290451625	Banking Center dall'estero	Estero (costo operatore)	N	Banca
N	MED	N101	+39800822056	Centrale di allarme Blocco Carte (carta di debito)	Italia	N	Terzo (centrale blocco carte interbancaria)
N	MED	N102	+390260843768	Centrale di allarme Blocco Carte dall'estero	Estero	N	Terzo (centrale blocco carte interbancaria)
N	MED	N103	+39800151616	Servizio clienti Nexi: blocco carte di credito	Italia (numero verde)	N	Terzo (Nexi)
N	MED	N104	+390234980020	Servizio clienti Nexi dall'estero	Estero	N	Terzo (Nexi)
N	MED	N105	+18004736896	Servizio clienti Nexi dagli Stati Uniti	USA	N	Terzo (Nexi)
N	FND	N106	+39800254762	Blocco carta di credito (furto, smarrimento, contraffazione)	Italia (numero verde, cellulare e fisso)	N	Banca
N	FND	N107	+390553232242	Blocco carta di credito dall'estero	Estero	N	Banca
N	FND	N108	+39803888	Servizio clienti; informazioni carta	Italia (da telefono fisso)	N	Banca
N	FND	N109	+390552666111	Servizio clienti da cellulare	Italia (da cellulare)	N	Banca
N	FND	N110	+390553374555	Informazioni carta da cellulare	Italia (da cellulare)	N	Banca
N	FND	N111	+39848844999	Richiesta di un prestito	Italia	N	Banca
N	FND	N112	+39848800615	Apertura Conto Deposito	Italia	N	Banca
N	BUD	N113	+39800290915	Blocco carte buddy (furto o smarrimento)	Italia (numero verde)	N	Banca
N	BUD	N114	+390286814900	Blocco carte buddy dall'estero	Estero	N	Banca
N	ING	N115	+39800822056	Blocco carta (furto, smarrimento, clonazione)	Italia	N	Servizio blocco carte (stesso numero pubblicato anche da Credem)
N	ING	N116	+390260843768	Blocco carta dall'estero	Estero	N	Servizio blocco carte (stesso numero pubblicato anche da Credem)
N	SEL	N117	+39800663399	Assistenza carte e blocco carte	Italia (numero verde, da telefono fisso)	N	Banca
N	SEL	N118	+390152434614	Assistenza carte e blocco carte	Cellulari ed estero	N	Banca
N	SEL	N119	+39800142142	Assistenza app e Internet Banking	Italia (numero verde, da telefono fisso)	N	Banca
N	SEL	N120	+390152434617	Assistenza app e Internet Banking	Cellulari ed estero	N	Banca
N	SEL	N121	+390152434600	Banca telefonica (Telephone Banking)	Non indicato	N	Banca
N	CRE	N122	+39800822056	Blocco carta di debito CredemCard	Italia (numero verde)	N	Servizio blocco carte (stesso numero pubblicato anche da ING)
N	CRE	N123	+390260843768	Blocco carta di debito CredemCard dall'estero	Estero	N	Servizio blocco carte (stesso numero pubblicato anche da ING)
N	CRE	N124	+39800258852	Blocco carta di credito EGO	Italia (numero verde)	N	Banca
N	CRE	N125	+390522583583	Blocco carta di credito EGO dall'estero	Estero	N	Banca
N	CRE	N126	+39800151616	Blocco CredemCard International e altre carte Nexi	Italia (numero verde)	N	Nexi
N	CRE	N127	+390234980020	Blocco CredemCard International e altre carte Nexi dall'estero	Estero	N	Nexi
N	NEX	N128	+39800151616	Blocco carte con operatore	Italia	N	Nexi
N	NEX	N129	+390234980020	Blocco carte con operatore dall'estero	Estero	N	Nexi
N	NEX	N130	+18004736896	Blocco carte con operatore dagli USA	Estero (solo da linea telefonica USA)	N	Nexi
N	MBP	N131	+39800151616	Blocco carte con operatore	Italia	N	Nexi
N	MBP	N132	+390234980020	Blocco carte con operatore dall'estero	Estero	N	Nexi
N	MBP	N133	+18004736896	Blocco carte con operatore dagli USA	Estero (solo da linea telefonica USA)	N	Nexi
`]),"")),lt("ricette.tsv",ea(vt([`# Ricette di Guardaspalle: app per categoria, testi degli avvisi, frasi e combinazioni di segnali.
A	portafoglio	com.google.android.apps.walletnfcrel	Google Wallet
A	portafoglio	com.samsung.android.spay	Samsung Wallet
A	assistente	com.google.android.apps.bard	Google Gemini
A	assistente	com.openai.chatgpt	ChatGPT
A	identita	posteitaliane.posteapp.appposteid	PosteID
A	identita	it.ipzs.cieid	CieID
A	riunioni	us.zoom.videomeetings	Zoom
A	riunioni	com.microsoft.teams	Microsoft Teams
A	riunioni	com.google.android.apps.tachyon	Google Meet
A	riunioni	com.tencent.voov	VooV Meeting
T	carta-telefono	Possibile truffa: ti chiedono di avvicinare la carta al telefono	Non avvicino la carta	Chi te lo chiede pu\xF2 leggere la carta a distanza e usarla per pagare o prelevare.	Nessuna banca chiede di appoggiare la carta al telefono per \xABcontrollarla\xBB o \xABsbloccarla\xBB.	Non scrivere il PIN della carta in nessuna app.
T	carta-telefono-chiamata	Fermati. Ti chiedono di avvicinare la carta al telefono	Non avvicino la carta	Chi ti ha chiamato pu\xF2 leggere la carta a distanza e usarla subito.	Nessuna banca lo chiede. Non scrivere il PIN della carta in nessuna app.
T	euro-digitale	Messaggio da controllare: parla dell'euro digitale	Non apro il link	L'euro digitale non \xE8 ancora in uso: nessuno ti pu\xF2 chiedere di attivarlo o di registrarti.	Non aprire il link e non dare dati o codici.
T	it-wallet	Messaggio da controllare: parla del portafoglio dei documenti	Non apro il link	Il portafoglio dei documenti si attiva solo dentro l'app IO, mai da un link arrivato per messaggio.	Non dare SPID, codici o foto dei documenti.
T	finto-recupero	Possibile truffa: promettono di farti riavere i soldi	Non pago e non do dati	Chi promette di recuperare soldi persi in una truffa, e chiede un pagamento o i dati del conto, sta truffando di nuovo.	Il rimborso si chiede solo alla propria banca, con la denuncia.
T	codice-portafoglio	Possibile truffa: vogliono il codice per mettere la tua carta nel loro telefono	Non do il codice	Il codice per aggiungere una carta a un portafoglio serve solo a te, sul tuo telefono.	Chi lo riceve pu\xF2 pagare nei negozi con la tua carta.
T	portafoglio-chiamata	Fermati. Hai aperto il portafoglio delle carte durante una telefonata	Non aggiungo carte	Se chi ti ha chiamato ti chiede di aggiungere una carta o di leggergli un codice, \xE8 una truffa.
T	assistente-pagamento	Un assistente e poi un'app di pagamento	Controllo io	Prima di pagare, guarda tu a chi vanno i soldi.
T	voto-link	Messaggio da controllare: ti chiedono un voto con un link	Non apro il link	\xC8 un modo molto usato per rubare WhatsApp: il link chiede il tuo numero e poi un codice.	Se scrive un amico, chiamalo a voce: il suo profilo pu\xF2 essere stato rubato.
T	curriculum	Messaggio da controllare: lavoro offerto da chi non conosci	Non rispondo	Chi dice di avere ricevuto il tuo curriculum e ti sposta su un'altra chat di solito porta a un finto lavoro con soldi da versare.	Non mandare documenti e non versare nulla.
T	soldi-per-errore	Messaggio da controllare: soldi mandati \xABper errore\xBB	Non rimando soldi	Chi dice di averti mandato soldi per sbaglio e li rivuole su un altro numero o conto spesso sta truffando.	Se un accredito c'\xE8 davvero, la restituzione si chiede alla propria banca: non si fa da soli.
T	seriale-sim	Possibile truffa: vogliono il numero di serie della tua SIM	Non do il seriale della SIM	Con il numero di serie della SIM e un documento si pu\xF2 spostare il tuo numero su un'altra SIM e ricevere i codici della banca.	Nessuna banca lo chiede.
T	soldi-prima	Messaggio da controllare: soldi chiesti prima di un prestito o di una polizza	Non pago in anticipo	Un prestito vero non chiede spese prima di essere erogato. Una polizza vera non si paga con una ricarica sulla carta di una persona.	Cerca tu il nome di chi te la offre negli elenchi di Banca d'Italia e IVASS.
T	documenti-selfie	Messaggio da controllare: vogliono foto dei documenti e un selfie	Non mando documenti	Con un documento e un selfie si possono aprire conti, prestiti e un'identit\xE0 digitale a tuo nome.	Gli enti veri non chiedono foto dei documenti con un link arrivato per messaggio.
T	carta-consegna	Possibile truffa: vogliono che consegni o spedisca la tua carta	Non consegno la carta	Nessuna banca manda qualcuno a ritirare una carta, nemmeno tagliata: il chip funziona ancora.	Carta e PIN non si consegnano e non si spediscono a nessuno.
T	carta-consegna-chiamata	Fermati. Vogliono che consegni o spedisca la tua carta	Non consegno la carta	Nessuna banca manda qualcuno a ritirare una carta, nemmeno tagliata: il chip funziona ancora.	Non aprire la porta a incaricati annunciati al telefono.
T	deviazione-chiamate	Possibile truffa: ti chiedono di deviare le tue chiamate	Non digito quel codice	I codici con asterisco e cancelletto scritti sul tastierino possono mandare le tue chiamate a un altro numero.	Chi li detta vuole ricevere al posto tuo le chiamate di controllo della banca.
T	banca-in-segreto	Possibile truffa: ti mandano in banca o allo sportello e ti chiedono il segreto	Non ci vado	Chi ti manda in filiale, al bancomat o a uno sportello di criptovalute e ti dice di non spiegare il motivo sta truffando.	Racconta tutto al cassiere, con le tue parole.
T	identita-chiamata	Fermati. Hai aperto l'app della tua identit\xE0 digitale durante una telefonata	Non approvo nulla	Se chi ti ha chiamato ti chiede di approvare un accesso o di leggergli un codice, \xE8 una truffa.	Con la tua identit\xE0 digitale si aprono conti e prestiti a tuo nome.
T	riunioni-chiamata	Fermati. Hai aperto un'app di riunioni durante una telefonata	Non condivido lo schermo	Se chi ti ha chiamato ti chiede di condividere lo schermo, pu\xF2 vedere codici e password mentre li scrivi.	Nessuna banca lo chiede.
T	approva-per-ricevere	Possibile truffa: ti chiedono di approvare nell'app della banca per ricevere soldi	Non approvo	Per ricevere soldi non si approva mai nulla: una notifica da approvare nell'app della banca fa uscire i soldi, non entrare.	Se non stai pagando tu qualcosa, rifiuta la notifica e chiama la banca al numero che trovi sulla carta.
F	carta-telefono	attiva	giallo	carta-telefono	niente	carta|bancomat|tessera;retro del telefono|dietro il telefono|dietro al telefono|vicino al telefono|sotto il telefono|contro il telefono|retro del cellulare|dietro il cellulare|dietro al cellulare|retro dello smartphone|dietro lo smartphone|carta al telefono|carta sul telefono|carta al cellulare|carta sul cellulare|carta allo smartphone|carta sullo smartphone|carta al dispositivo|bancomat al telefono|bancomat sul telefono|tessera al telefono;avvicina|avvicinare|avvicini|avvicinala|avvicinando|appoggia|appoggiare|appoggi|appoggiata|appoggiala|appoggiando|accosta|accostare|accosti|poggia|poggiare|poggiata|tieni|tenga|tenere|tenendo|metti|metta|mettere|posiziona|posizioni|posizionare
F	euro-digitale	attiva	giallo	euro-digitale	link	euro digitale;attiva il|attiva subito|attiva ora|attivare il|attivazione|registrati|verifica i tuoi|conferma i tuoi|aggiorna i tuoi|il tuo portafoglio|il tuo wallet|il tuo conto|scade|sospeso|bloccato|richiedi
F	it-wallet	attiva	giallo	it-wallet	link	it-wallet|it wallet|itwallet|wallet europeo|eudi wallet|portafoglio digitale europeo;rinnova|rinnovo|rinnovare|scade|scadenza|scaduto|sospeso|bloccato|riattiva|riattivare|verifica i tuoi|conferma i tuoi|aggiorna i `,`tuoi
F	finto-recupero	silenzio	giallo	finto-recupero	niente	recupero|recuperare|recuperiamo|riavere|restituzione|rimborso;truffa|truffato|truffati|frode|raggirato|soldi persi|fondi persi|somme perse;anticipo|commissione|spese legali|tassa|iban|dati del conto|coordinate|contattaci|scrivici|studio legale|avvocato
F	codice-portafoglio	silenzio	rosso	codice-portafoglio	niente	codice;aggiungere la carta|aggiunta della carta|carta al portafoglio|carta al wallet|google wallet|samsung wallet|apple pay|google pay;comunicalo all|comunicalo a|dettalo|forniscilo|riferiscilo|operatore che ti|all'operatore
F	voto-link	attiva	giallo	voto-link	link	vota|votare|votami|voto|votazione|votate;figlia|figlio|nipote|amica|amico|ballerina|bambina|cugina|sorella|ragazza
F	curriculum	silenzio	giallo	curriculum	niente	curriculum|candidatura|profilo professionale;whatsapp|telegram;ricevuto|selezionato|esaminato|aggiungimi|mi aggiunga|contattami|contattaci|scrivimi|scrivici|ci scriva|mi scriva
F	soldi-per-errore	attiva	giallo	soldi-per-errore	niente	per errore|per sbaglio|destinatario sbagliato|numero sbagliato;rimandameli|rimandarmeli|restituiscimi|restituirmeli|restituirli|rimandami|me li rimandi|me li restituisci|restituisca|restituire la somma|restituisca la somma|rimandarli;euro|soldi|bonifico|ricarica|somma|importo|prestito|accredito|accreditato|pagamento
F	seriale-sim	attiva	rosso	seriale-sim	niente	iccid|seriale della sim|numero di serie della sim|numero seriale della sim|seriale sim|codice iccid;mandami|mi mandi|inviami|inserisci|inserire|comunica|comunicare|comunichi|fornire|fornisci|fornisca|digita|digiti|scrivi|scriva|conferma|confermi|foto|stampato
F	soldi-prima	silenzio	giallo	soldi-prima	niente	prestito|finanziamento|polizza|assicurazione|rc auto|preventivo;istruttoria|spese di pratica|spese di apertura|anticipo|ricarica|prepagata|postepay;versare|versi|versamento|effettui|effettuare|paghi|pagare|invii la ricevuta|inviare la ricevuta
F	documenti-selfie	attiva	giallo	documenti-selfie	link	selfie|foto del viso|video del viso|foto del volto|video del volto;documento|carta d'identit\xE0|carta di identit\xE0|patente|tessera sanitaria|busta paga|passaporto
F	carta-consegna	attiva	giallo	carta-consegna	niente	carta|bancomat|tessera;incaricato|corriere|funzionario|addetto|passer\xE0 a ritirare|passera a ritirare|busta chiusa|spedisca|spedire|spediscila;tagli|tagliare|tagliala|tagliata|chip|consegni|consegnala|insieme al pin|con il pin
F	deviazione-chiamate	attiva	giallo	deviazione-chiamate	niente	tastierino|digiti|digita|digitare|componga|comporre|componi;asterisco|cancelletto|deviazione di chiamata|deviazione delle chiamate|inoltro di chiamata|inoltro chiamate|inoltro delle chiamate|trasferimento di chiamata|deviare le chiamate
F	banca-in-segreto	silenzio	rosso	banca-in-segreto	niente	filiale|sportello|bancomat|postamat|ufficio postale|cassiere;non dica|non dire|non dirlo|non spieghi|non riveli|se le chiedono|se ti chiedono|dipendenti coinvolti|sono coinvolti;bonifico|prelevi|prelievo|versi|versamento|contanti|ricarica
F	approva-per-ricevere	attiva	giallo	approva-per-ricevere	niente	approva|approvare|approvi|autorizza|autorizzare|autorizzi|conferma la notifica|confermare la notifica;notifica|app della banca|app della tua banca|app bancaria|home banking;rimborso|accredito|ricevere|riaccredito|bonus|vincita
R	carta-telefono-chiamata	attiva	rosso	chiamata-sospetta	30	frase:carta-telefono	carta-telefono-chiamata
R	portafoglio-in-chiamata	silenzio	rosso	chiamata-sospetta	30	app:portafoglio	portafoglio-chiamata
R	codice-poi-portafoglio	silenzio	rosso	chiamata	15	codice>app:portafoglio	portafoglio-chiamata
R	assistente-poi-pagamento	silenzio	giallo	sempre	5	app:assistente>app:finanza	assistente-pagamento
R	carta-consegna-chiamata	attiva	rosso	chiamata-sospetta	30	frase:carta-consegna	carta-consegna-chiamata
R	identita-in-chiamata	attiva	rosso	chiamata-sospetta	30	app:identita	identita-chiamata
R	riunioni-in-chiamata	silenzio	rosso	chiamata-sospetta	30	app:riunioni	riunioni-chiamata
`]),""))])}function Fh(){return a=>a.fn()}var Xl;function s0(){return Xl===l&&new co,Xl}var Ql;function Mh(){return Ql===l&&new uo,Ql}var Au,jh,Y1;function Uh(){if(Y1)return mt;Y1=!0,Au=new Wi("ATTIVA",0),jh=new Wi("SILENZIO",1)}var Zl;function Iu(){return Zl===l&&new _o,Zl}var Dh;function W1(){return Uh(),Au}function zn(a,t){return R.sa(t)}var Vl;function Kh(){return Vl===l&&new po,Vl}var l0;function Hh(a){for(var t=0,n=a.b2(),i=0;i<P(n);){var e=Pt(n,i);i=i+1|0,Or(e)&&(t=t+1|0)}var r=t,o,s=a.b2(),c;t:{for(var u=0;u<P(s);){var _=Pt(s,u);if(u=u+1|0,_===58||_===47){c=!0;break t}}c=!1}return c?o=" xdataorax ":4<=r&&r<=8?o=" xcodicex ":o=" xnumx ",o}function Gh(a){return a.b2()}function Yh(a){return a.length>=2}var Jl;function Wh(){return Jl===l&&new go,Jl}function Xh(a,t){var n=qc(a.gh_1.xa(t)),i;if(n==null)return!1;i=n;var e=i,r=rn(t,e.ab().s1_1+1|0),o;if(a.ih_1.ua(r))o=!1;else{var s=w(ra(yt(r)?r:S()));o=R.sa("\\s+").gb(s,0).j1()<=4}return o}function X1(a,t,n,i){var e=n.xa(a),r;t:{for(var o=e.d1();o.e1();){var s=o.f1(),c;a:{var u;if(g(t,N)?u=t.g1():u=!1,u){c=!1;break a}for(var _=t.d1();_.e1();){var f=_.f1(),v,p=f.r1_1-s.ab().s1_1|0;if(0<=p&&p<=i)v=!0;else{var h=s.ab().r1_1-f.s1_1|0;v=0<=h?h<=i:!1}if(v){c=!0;break a}}c=!1}if(c){r=!0;break t}}r=!1}return r}function Qh(a){return t=>{var n=on(t.b2(),It([46,44,59,58,41,33,63])),i=oa().ts(n),e=j(n,"http",!0)||j(n,"www.",!0)||an(n,47),r;return P(i)===0?r=t.b2():(a.t(new bo(n,i,e)),r=(e?" xlinkx ":" xdomx ")+rn(t.b2(),n.length)),r}}function Zh(a,t){return n=>{var i=Rc(Zt(a._v,0,n.ab().r1_1),40),e=Xh(oa(),i)||oa().hh_1.ua(i)?null:oa().us(n.b2()),r;return e==null?r=n.b2():(t.t(e),r=" xtelx "),r}}function Vh(a){return a.ab()}var $l;function oa(){return $l===l&&new No,$l}var Cu,Bu,Su,Q1;function c0(){if(Q1)return mt;Q1=!0,Cu=new Xn("REPORTED",0),Bu=new Xn("HIDDEN_ADDRESS",1),Su=new Xn("IMITATES",2)}function Jh(a,t){var n=Xa(Nn(t,"www."),It([46])),i=tn(0,Ya(n.j1()-2|0,0)),e=E.s(st(i,10)),r=i.r1_1,o=i.s1_1;if(r<=o)do{var s=r;r=r+1|0;var c=s,u=ea(rl(n,c),".");e.t(u)}while(s!==o);for(var _=E.i1(),f=e.d1();f.e1();){var v=f.f1();an(v,46)&&_.t(v)}return _}var t0;function Z1(){return t0===l&&new zo,t0}function $h(){return c0(),Cu}function tm(){return c0(),Bu}function am(){return c0(),Su}var yu,qu,Pu,V1;function u0(){if(V1)return mt;V1=!0,yu=new Zn("NONE",0),qu=new Zn("CAUTION",1),Pu=new Zn("DANGER",2)}var Ru,Tu,Ou,Lu,Fu,Mu,ju,Uu,Du,Ku,Hu,Gu,Yu,Wu,Xu,Qu,Zu,Vu,Ju,$u,t_,a_,n_,i_,e_,r_,o_,s_,l_,c_,u_,__,f_,v_,d_,p_,h_,m_,g_,b_,w_,N_,z_,E_,x_,k_,J1;function B(){if(J1)return mt;J1=!0,Ru=new C("LINK",0,2,"Dentro c'\xE8 un link da toccare"),Tu=new C("SHORT_LINK",1,1,"Il link \xE8 accorciato e nasconde il sito vero"),Ou=new C("FAKE_BRAND_LINK",2,4,"Il link non porta al sito della banca nominata"),Lu=new C("BRAND_WITH_LINK",3,1,"Nomina una banca o un ente e ti manda su un link"),Fu=new C("PREMIUM_NUMBER",4,5,"Ti fa chiamare un numero a pagamento, di quelli che iniziano con 89"),Mu=new C("UNLISTED_NUMBER",5,4,"Ti fa chiamare un numero che non \xE8 tra quelli ufficiali che conosco"),ju=new C("URGENCY",6,1,"Mette fretta"),Uu=new C("THREAT",7,1,"Minaccia sanzioni o sospensioni"),Du=new C("ACCOUNT_ALARM",8,2,"Parla di accessi, blocchi o operazioni anomale"),Ku=new C("CLICK_REQUEST",9,1,"Chiede di aprire un link"),Hu=new C("DATA_REQUEST",10,2,"Chiede di verificare o aggiornare i tuoi dati"),Gu=new C("CODE_REQUEST",11,5,"Chiede codici, PIN o password"),Yu=new C("CODE_WITH_LINK",12,3,"Unisce un codice a un link"),Wu=new C("FAKE_DEBT",13,2,"Parla di un pagamento arretrato o di una pratica irregolare"),Xu=new C("PAY_NOW",14,2,"Chiede di pagare subito"),Qu=new C("FEE_ON_LINK",15,3,"Chiede di pagare una piccola somma da un link per un pacco, un pedaggio o una multa"),Zu=new C("GENERIC_BAIT",16,2,"Frase vaga per farti richiamare"),Vu=new C("PRIZE",17,2,"Promette un premio"),Ju=new C("REFUND_BAIT",18,2,"Promette un rimborso"),$u=new C("EASY_JOB",19,3,"Offre guadagni facili"),t_=new C("INVESTMENT",20,3,"Propone investimenti o sblocchi a pagamento"),a_=new C("WRONG_NUMBER_HOOK",21,3,"Finge un numero sbagliato per attaccare discorso"),n_=new C("FAMILY_NEW_NUMBER",22,4,"Dice di essere un familiare con un numero nuovo"),i_=new C("MONEY_REQUEST",23,2,"Chiede denaro o un bonifico"),e_=new C("ISOLATION",24,3,"Chiede di non parlarne o di restare in linea"),r_=new C("SAFE_ACCOUNT",25,4,"Parla di un \xABconto sicuro\xBB dove spostare i soldi"),o_=new C("AUTHORITY",26,1,"Si presenta come forza dell'ordine o ufficio pubblico"),s_=new C("AUTHORITY_MONEY",27,4,"Le forze dell'ordine non chiedono mai bonifici, contanti o gioielli"),l_=new C("FAKE_OPERATOR",28,2,"Si presenta come operatore o ufficio antifrode"),c_=new C("PHONE_GUIDANCE",29,3,"Ti guida passo passo dentro l'app della banca"),u_=new C("REMOTE_CONTROL",30,4,"Chiede di installare un'app o condividere lo schermo"),__=new C("FALSE_REASSURANCE",31,1,"Promette che i soldi torneranno"),f_=new C("LOOKS_LIKE_SCAM",32,0,"Somiglia a messaggi di truffa gi\xE0 noti"),v_=new C("REPORTED",33,5,"Contiene un numero o un sito gi\xE0 segnalato come truffa"),d_=new C("MARKETPLACE_PAYOUT",34,5,"Per ricevere un pagamento non servono link, dati della carta, codici o ricariche"),p_=new C("MOVE_TO_CHAT",35,1,"Chiede di spostarsi su un'altra chat"),h_=new C("PAY_TO_UNLOCK",36,4,"Chiede di pagare per sbloccare un guadagno"),m_=new C("ACCOUNT_TAKEOVER",37,5,"Chiede un codice arrivato a te: serve a rubarti l'account"),g_=new C("VOTE_BAIT",38,3,"Chiede di votare o aiutare aprendo un link"),b_=new C("FAKE_SUPPORT",39,3,"Si presenta come assistenza di un'app o di un social"),w_=new C("GIFT_CARD",40,3,"Chiede carte regalo o i loro codici"),N_=new C("NEVER_MET",41,2,"Storia tipica di chi chiede soldi senza essersi mai fatto vedere"),z_=new C("ADVANCE_PAYMENT",42,3,"Chiede una caparra o una ricarica prima di farti vedere quello che compri"),E_=new C("APP_FILE",43,5,"Fa installare un'app da un file o da un link, fuori dallo store del telefono"),x_=new C("APP_FROM_LINK",44,3,"Chiede di scaricare o aggiornare un'app da un link"),k_=new C("CALL_FORWARD",45,5,"Fa digitare un codice che manda le tue chiamate a un altro numero")}var A_,I_,C_,B_,S_,y_,q_,P_,R_,T_,O_,L_,F_,M_,j_,U_,$1;function Ot(){if($1)return mt;$1=!0,A_=new bt("FAKE_BANK",0),I_=new bt("CALLBACK_NUMBER",1),C_=new bt("FAKE_FAMILY",2),B_=new bt("FAKE_AUTHORITY",3),S_=new bt("PHISHING_LINK",4),y_=new bt("JOB_INVESTMENT",5),q_=new bt("PRIZE_REFUND",6),P_=new bt("FAKE_PAYMENT",7),R_=new bt("REMOTE_CONTROL",8),T_=new bt("GENERIC",9),O_=new bt("MARKETPLACE",10),L_=new bt("ACCOUNT_THEFT",11),F_=new bt("ROMANCE",12),M_=new bt("FAKE_SELLER",13),j_=new bt("APP_INSTALL",14),U_=new bt("PHONE_CODE",15)}function nm(a,t){var n=t.ft_1,i=a.ft_1;return Al(n,i)}function Kn(a,t){var n=t.toLowerCase(),i=Nn(on(n,It([46])),"www."),e=x().bu_1,r;t:{var o;if(g(e,N)?o=e.g1():o=!1,o){r=!1;break t}for(var s=e.d1();s.e1();){var c=s.f1();if(i===c||Lr(i,"."+c)){r=!0;break t}}r=!1}return r}function im(a,t){var n=t.toLowerCase(),i=Nn(on(n,It([46])),"www."),e=x().vt_1,r;t:{var o;if(g(e,N)?o=e.g1():o=!1,o){r=!1;break t}for(var s=e.d1();s.e1();){var c=s.f1();if(i===c||Lr(i,"."+c)){r=!0;break t}}r=!1}return r}function tu(a,t,n){for(var i=R.sa("[^a-z0-9]").ya(t,""),e,r=n.lk_1,o=E.s(st(r,10)),s=r.d1();s.e1();){var c=s.f1(),u=Ma().io(c);o.t(u)}var _;t:{var f;if(g(o,N)?f=o.g1():f=!1,f){_=!1;break t}for(var v=o.d1();v.e1();){var p=v.f1();if(au(i,t,p)){_=!0;break t}}_=!1}if(_)e=!0;else{for(var h=n.nk_1,z=E.s(st(h,10)),I=h.d1();I.e1();){var y=I.f1(),q=wl(Ea(y,46),"-","");z.t(q)}var F;t:{var L;if(g(z,N)?L=z.g1():L=!1,L){F=!1;break t}for(var Z=z.d1();Z.e1();){var ut=Z.f1();if(au(i,t,ut)){F=!0;break t}}F=!1}e=F}return e}function em(a,t,n,i){return t.y1(Lo())?bm():t.y1(ne())||t.y1(Go())?gm():t.y1(Oo())?vm():t.y1($i())||t.y1(G_())?pm():t.y1(h0())&&!(t.y1(yo())&&t.y1(Po()))?dm():t.y1(ae())?mm():t.y1(Ho())?eu():t.y1(m0())||t.y1(te())?hm():t.y1(Ro())?_m():t.y1(d0())?iu():t.y1(Ji())||t.y1(Vi())||t.y1(ai())||t.y1(To())?Tl():t.y1(Zi())||t.y1(qo())?um():t.y1(Uo())||t.y1(Do())||t.y1(Ko())?eu():t.y1(_0())?Tl():t.y1(f0())||(t.y1(ln())||t.y1(Vn()))&&(!n||!i)?ru():t.y1(K_())||t.y1(Po())?fm():t.y1(cn())&&n?Tl():t.y1(cn())?Y_():t.y1(H_())?iu():(t.y1(v0())||t.y1(kn()),ou())}var a0;function x(){return a0===l&&new Io,a0}function A(a,t){return t.ua(a)}function au(a,t,n){return n.length>=7?xa(a,n):n.length>=5?R.sa("(?<![a-z])"+Ha().ia(n)+"(?![a-z])").ua(t):!1}function sn(){return u0(),yu}function Hn(){return u0(),qu}function xn(){return u0(),Pu}function cn(){return B(),Ru}function D_(){return B(),Tu}function _0(){return B(),Ou}function yo(){return B(),Lu}function Zi(){return B(),Fu}function qo(){return B(),Mu}function Li(){return B(),ju}function Gn(){return B(),Uu}function Yn(){return B(),Du}function n0(){return B(),Ku}function Fi(){return B(),Hu}function Vi(){return B(),Gu}function rm(){return B(),Yu}function ln(){return B(),Wu}function Vn(){return B(),Xu}function f0(){return B(),Qu}function nu(){return B(),Zu}function K_(){return B(),Vu}function Po(){return B(),Ju}function Uo(){return B(),$u}function Do(){return B(),t_}function Ko(){return B(),a_}function Ro(){return B(),n_}function kn(){return B(),i_}function v0(){return B(),e_}function Ji(){return B(),r_}function H_(){return B(),o_}function d0(){return B(),s_}function To(){return B(),l_}function ai(){return B(),c_}function Oo(){return B(),u_}function om(){return B(),__}function sm(){return B(),f_}function p0(){return B(),v_}function h0(){return B(),d_}function lm(){return B(),p_}function Ho(){return B(),h_}function $i(){return B(),m_}function G_(){return B(),g_}function cm(){return B(),b_}function te(){return B(),w_}function m0(){return B(),N_}function ae(){return B(),z_}function ne(){return B(),E_}function Go(){return B(),x_}function Lo(){return B(),k_}function Tl(){return Ot(),A_}function um(){return Ot(),I_}function _m(){return Ot(),C_}function iu(){return Ot(),B_}function Y_(){return Ot(),S_}function eu(){return Ot(),y_}function fm(){return Ot(),q_}function ru(){return Ot(),P_}function vm(){return Ot(),R_}function ou(){return Ot(),T_}function dm(){return Ot(),O_}function pm(){return Ot(),L_}function hm(){return Ot(),F_}function mm(){return Ot(),M_}function gm(){return Ot(),j_}function bm(){return Ot(),U_}var i0;function W_(){return i0===l&&new Bo,i0}function g0(){un();var a=X_,t=Ni;return vl("scudo",0,t,xm(),null),a.b2()}var X_;function wm(a){un();var t=g0().vk(Tc(a,4e3)),n=t.lc(),i=t.mc();if(i==null)return'{"livello":"niente"}';for(var e=n.rg_1,r=km,o=new So(r),s=ol(e,o),c=rl(s,2),u=E.i1(),_=c.d1();_.e1();){var f=_.f1();f.ft_1>=3&&u.t(f)}for(var v=E.s(st(u,10)),p=u.d1();p.e1();){var h=p.f1(),z=h.gt_1;v.t(z)}var I=bn(v,3),y=i.pl_1,q;y instanceof Ki?q='{"etichetta":'+pa(y.ym_1)+',"numero":'+pa(y.xm_1)+"}":q="null";for(var F=q,L=i.ml_1.equals(xn())?"pericolo":"attenzione",Z=pa(L),ut=pa(i.nl_1),H=i.ol_1,X=E.s(st(H,10)),ot=H.d1();ot.e1();){var Ct=ot.f1(),G=pa(Ct);X.t(G)}for(var pt=e0(X),tt=E.s(st(I,10)),_t=I.d1();_t.e1();){var at=_t.f1(),wt=pa(at);tt.t(wt)}return'{"livello":'+Z+',"titolo":'+ut+',"righe":'+pt+',"motivi":'+e0(tt)+',"chiama":'+F+"}"}function Nm(a,t,n,i,e,r,o){un();for(var s=Oh().bs(new Yi(a,t,n,i,e,r,o)),c=E.s(st(s,10)),u=s.d1();u.e1();){var _=u.f1(),f='{"id":'+pa(_.nr_1)+',"quando":'+pa(_.or_1.mr_1)+',"subito":'+_.or_1.equals(Kt())+',"testo":'+pa(_.pr_1)+"}";c.t(f)}return e0(c)}function zm(){return un(),'{"regole":3,"banche":'+g0().rf_1.zn_1.j1()+',"avvertenza":'+pa("Informazioni generali, verificate il 9 dicembre 2026. Non sono un parere legale. Guardaspalle non pu\xF2 fermare un bonifico n\xE9 recuperare denaro: pu\xF2 farlo solo la banca.")+',"recupero":'+pa("Guardaspalle non telefona mai e non chiede mai denaro. Chi si offre di recuperare i tuoi soldi a pagamento \xE8 un altro truffatore.")+',"nonFerma":'+pa("Guardaspalle non pu\xF2 fermare il pagamento: pu\xF2 aiutarti a chiederlo alla banca, subito.")+"}"}function pa(a){un();var t=Qt.b1();t.n8(34);for(var n=0,i=a.length;n<i;){var e=Q(a,n);if(n=n+1|0,e===34)t.m8('\\"');else if(e===92)t.m8("\\\\");else if(e===10)t.m8("\\n");else if(e===13)t.m8("\\r");else if(e===9)t.m8("\\t");else{var r,o;if(_a(e)<32?o=!0:o=_a(e)===8232,o?r=!0:r=_a(e)===8233,r){var s=t.m8("\\u"),c=_a(e);s.m8(Bl(gl(c,16),4,48))}else t.n8(e)}}return t.n8(34),t.toString()}function e0(a){return un(),ea(a,",","[","]")}function Em(){return un(),new Hr(Ma().dn(),new Mi,l0.dn())}function xm(){return()=>g0()}function km(a,t){un();var n=t.ft_1,i=a.ft_1;return Al(n,i)}var su;function un(){su||(su=!0,X_=pl(Em))}d(Mi,"Settings",Mi);$(Dr);d(ji,"Memory",ji);$(Kr);d(Hr,"Scudo");J(Gr,"RuleBundle");$(Yr);d(Ui,"AppCatalog");d(Wn,"Direction");d(Wr,"Line");d(Di,"Issuer");d(Xr,"NumberHit");d(Qr,"Row");$(Zr);d(Vr,"Registry");J(Jr,"HangUp");d(Ki,"CallBackOfficial");J(Hi,"DoNothing");J($r,"VerifyOldNumber");d(O,"AlertKind");d(Za,"Alert");J(to,"Phrases");$(ao);d(no,"CardShield");$(io);d(eo,"InvestWatch");d(Jn,"RuleConfig",Jn);d(gt,"Reason");d($n,"ChargeHistory",$n);d(Ht,"CallTag");$(ro);d(oo,"CallAdvisor");d(ti,"CorrelatorConfig",ti);$(so);d(Gi,"Correlator",Gi);d(Yi,"Answers",Yi);d(En,"Window");d(M,"Step");J(lo,"Emergency");J(co,"Risorse");J(uo,"Limiti");d(Wi,"Modo");$(_o);d(fo,"Ricette");$(vo);d(Xi,"RicetteState",Xi);J(po,"AdCheck");$(ho);d(mo,"Classifier");J(go,"Features");d(bo,"Link");d(Qi,"Phone");d(wo,"Extracted");J(No,"Extractor");d(Xn,"SiteReason");d(Qn,"SiteFinding");$(zo);d(Eo,"SiteCheck");d(Zn,"Level");d(C,"Signal");d(bt,"Category");d(xo,"Message");d(ko,"sam$kotlin_Comparator$0",l,l,[Pa,qa]);d(Ao,"Verdict");$(Io);d(Co,"TextEngine");J(Bo,"Piattaforma");d(So,"sam$kotlin_Comparator$0",l,l,[Pa,qa]);fu=new Jr;ct=new Hi;vu=new $r;Dh=new vo;l0=new ho;return bf(Am);})();
