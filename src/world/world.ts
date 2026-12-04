import * as THREE from 'three';
import { concreteTexture, asphaltTexture, brickTexture, woodTexture, metalTexture, glassTexture, redEarthTexture } from './materials';

export class World {
  scene: any;
  constructor(scene: any) {
    this.scene = scene;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), redEarthTexture());
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    const roadMat = asphaltTexture();
    for (let i = -560; i <= 560; i += 120) {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(1200, 22), roadMat); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.03, i); scene.add(r);
      const r2 = new THREE.Mesh(new THREE.PlaneGeometry(22, 1200), roadMat); r2.rotation.x = -Math.PI / 2; r2.position.set(i, 0.03, 0); scene.add(r2);
      // sidewalk
      const sw = new THREE.Mesh(new THREE.PlaneGeometry(1200, 6), new THREE.MeshStandardMaterial({ color: 0xbbbbaa }));
      sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.04, i + 14); scene.add(sw);
    }

    const matWall = (c: number) => { const m = concreteTexture(); m.color = new THREE.Color(c); return m; };
    const colors = [0xd9c09a, 0xb8865b, 0xffffff, 0xe8d4a8, 0xcccccc];

    const makeBuilding = (x:number,z:number,w:number,h:number,d:number,color:number, type:number) => {
      const group = new THREE.Group();
      group.position.set(x,0,z);
      // main block
      const main = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), matWall(color));
      main.position.y = h/2; main.castShadow=true; main.receiveShadow=true; group.add(main);
      // side wing
      const wing = new THREE.Mesh(new THREE.BoxGeometry(w*0.4, h*0.6, d*0.4), matWall(colors[Math.floor(Math.random()*colors.length)]));
      wing.position.set(w*0.3, h*0.3, d*0.3); group.add(wing);
      // door recess
      const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(3, 4, 0.3), new THREE.MeshStandardMaterial({color:0x8a6a4a}));
      doorFrame.position.set(0,2,d/2+0.15); group.add(doorFrame);
      const door = new THREE.Mesh(new THREE.PlaneGeometry(2.2,3.5), new THREE.MeshStandardMaterial({color:0x3a2a1a}));
      door.position.set(0,1.75,d/2+0.31); group.add(door);
      // windows with frames
      for(let wy=4; wy<h-3; wy+=4){
        for(let wx=-w/3; wx<=w/3; wx+=w/3){
          const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2,2.4,0.2), new THREE.MeshStandardMaterial({color:0xaaaaaa}));
          frame.position.set(wx,wy,d/2+0.1); group.add(frame);
          const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8,2), new THREE.MeshStandardMaterial({color:0x88ccff,transparent:true,opacity:0.5,metalness:0.3,roughness:0.1}));
          win.position.set(wx,wy,d/2+0.21); group.add(win);
        }
      }
      // balcony
      if(type===1 && h>10){
        const bal = new THREE.Mesh(new THREE.BoxGeometry(w+1,0.3,2), new THREE.MeshStandardMaterial({color:0xcccccc}));
        bal.position.set(0,h*0.5,d/2+1); group.add(bal);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(w+1,1,0.1), new THREE.MeshStandardMaterial({color:0x888888,transparent:true,opacity:0.7}));
        rail.position.set(0,h*0.5+0.5,d/2+2); group.add(rail);
      }
      // roof
      if(type===0){
        // pitched roof
        const roofGeo = new THREE.ConeGeometry(Math.max(w,d)*0.75, 3, 4);
        const roof = new THREE.Mesh(roofGeo, new THREE.MeshStandardMaterial({color:0x8b4513}));
        roof.position.set(0,h+1.5,0); roof.rotation.y=Math.PI/4; group.add(roof);
      } else {
        const roof = new THREE.Mesh(new THREE.BoxGeometry(w+0.6,0.5,d+0.6), new THREE.MeshStandardMaterial({color:0x999999}));
        roof.position.set(0,h+0.25,0); group.add(roof);
        // water tank
        const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,2,12), new THREE.MeshStandardMaterial({color:0x4682b4}));
        tank.position.set(w*0.3,h+1.5,d*0.3); group.add(tank);
        // AC units
        for(let i=0;i<2;i++){
          const ac = new THREE.Mesh(new THREE.BoxGeometry(1.2,0.8,0.6), new THREE.MeshStandardMaterial({color:0xeeeeee}));
          ac.position.set(-w*0.3+i*1.5,h*0.7,d/2+0.4); group.add(ac);
        }
      }
      // awning for shops
      if(type===2){
        const awning = new THREE.Mesh(new THREE.BoxGeometry(w+1,0.2,2.5), new THREE.MeshStandardMaterial({color:0xff5533}));
        awning.position.set(0,3.5,d/2+1.2); group.add(awning);
        // sign
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(w*0.8,1.2), new THREE.MeshStandardMaterial({color:0xffcc00,emissive:0x332200}));
        sign.position.set(0,h-1,d/2+0.05); group.add(sign);
      }
      scene.add(group);
    };

    // Districts
    // Downtown: tall buildings
    for(let x=-200;x<=200;x+=60){
      for(let z=-200;z<=200;z+=60){
        if(Math.abs(x)<40 && Math.abs(z)<40) continue;
        makeBuilding(x,z, 18+Math.random()*8, 30+Math.random()*25, 18+Math.random()*8, colors[Math.floor(Math.random()*colors.length)], 1);
      }
    }
    // Residential
    for(let x=-480;x<=-240;x+=45){
      for(let z=-480;z<=480;z+=45){
        makeBuilding(x,z, 12+Math.random()*6, 8+Math.random()*8, 12+Math.random()*6, colors[Math.floor(Math.random()*colors.length)], 0);
      }
    }
    for(let x=240;x<=480;x+=45){
      for(let z=-480;z<=480;z+=45){
        makeBuilding(x,z, 12+Math.random()*6, 8+Math.random()*8, 12+Math.random()*6, colors[Math.floor(Math.random()*colors.length)], 0);
      }
    }
    // Commercial strip
    for(let x=-200;x<=200;x+=35){
      makeBuilding(x, 260, 12, 10, 10, 0xffffff, 2);
      makeBuilding(x, -260, 12, 10, 10, 0xffffff, 2);
    }

    // Market
    for(let i=0;i<30;i++){
      const x=(Math.random()-0.5)*200, z=260+(Math.random()-0.5)*60;
      const stall=new THREE.Mesh(new THREE.BoxGeometry(6,3,4), new THREE.MeshStandardMaterial({color:0xcc8844}));
      stall.position.set(x,1.5,z); scene.add(stall);
      const roof=new THREE.Mesh(new THREE.BoxGeometry(7,0.3,5), new THREE.MeshStandardMaterial({color:0xff5533}));
      roof.position.set(x,3.2,z); scene.add(roof);
      const goods=new THREE.Mesh(new THREE.BoxGeometry(4,1,2), new THREE.MeshStandardMaterial({color:0x44aa44}));
      goods.position.set(x,2.2,z); scene.add(goods);
    }

    // street lamps
    for(let i=-560;i<=560;i+=60){
      for(const zz of [-12,12]){
        const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,7), new THREE.MeshStandardMaterial({color:0x333333,metalness:0.6}));
        pole.position.set(i,3.5,zz); scene.add(pole);
        const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.5,8,8), new THREE.MeshStandardMaterial({color:0xffffcc,emissive:0xffffaa,emissiveIntensity:0.8}));
        lamp.position.set(i,7.2,zz); scene.add(lamp);
        const light=new THREE.PointLight(0xffeeaa,0.6,25);
        light.position.set(i,7.2,zz); scene.add(light);
      }
    }

    // palm trees
    for(let i=0;i<40;i++){
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.6,8), new THREE.MeshStandardMaterial({color:0x8b6a4a}));
      const x=(Math.random()-0.5)*1000, z=(Math.random()-0.5)*1000;
      trunk.position.set(x,4,z); scene.add(trunk);
      const leaves=new THREE.Mesh(new THREE.SphereGeometry(4,8,8), new THREE.MeshStandardMaterial({color:0x2d7a2d}));
      leaves.position.set(x,9,z); leaves.castShadow=true; scene.add(leaves);
    }

    // power poles with cables
    for(let i=-500;i<=500;i+=100){
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,9), new THREE.MeshStandardMaterial({color:0x5a4a3a}));
      pole.position.set(i,4.5,200); scene.add(pole);
      if(i<500){
        const cable=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,100), new THREE.MeshStandardMaterial({color:0x222222}));
        cable.rotation.z=Math.PI/2; cable.position.set(i+50,9,200); scene.add(cable);
      }
    }
  }
}
