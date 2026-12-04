import * as THREE from 'three';

export class World {
  scene: any;
  constructor(scene: any) {
    this.scene = scene;
    // ground
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshStandardMaterial({ color: 0xc2a86b }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    // helper to make building
    const makeBuilding = (x:number,z:number,w:number,h:number,d:number,color:number, style:number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), new THREE.MeshStandardMaterial({ color }));
      m.position.set(x,h/2,z); m.castShadow=true; m.receiveShadow=true; scene.add(m);
      // door
      const door = new THREE.Mesh(new THREE.PlaneGeometry(2.5,3.5), new THREE.MeshStandardMaterial({color:0x3a2a1a}));
      door.position.set(x,1.75,z+d/2+0.02); scene.add(door);
      // windows
      for(let wy=4; wy<h-2; wy+=4){
        const win = new THREE.Mesh(new THREE.PlaneGeometry(w*0.6,2), new THREE.MeshStandardMaterial({color:0x88ccff,transparent:true,opacity:0.6}));
        win.position.set(x,wy,z+d/2+0.02); scene.add(win);
      }
      // balcony (style 1)
      if(style===1 && h>10){
        const bal = new THREE.Mesh(new THREE.BoxGeometry(w+1,0.3,1.5), new THREE.MeshStandardMaterial({color:0xcccccc}));
        bal.position.set(x,h*0.6,z+d/2+0.8); scene.add(bal);
      }
      // roof flat cap
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w+0.5,0.4,d+0.5), new THREE.MeshStandardMaterial({color:0x999999}));
      roof.position.set(x,h+0.2,z); scene.add(roof);
    };

    const colors = [0xb8865b,0xd9c09a,0x9e7a5a,0xc9a87c,0xe8d4a8,0xffffff,0xcccccc];

    // roads grid larger
    const roadMat = new THREE.MeshStandardMaterial({color:0x444444});
    for(let i=-560;i<=560;i+=120){
      const r=new THREE.Mesh(new THREE.PlaneGeometry(1200,20),roadMat); r.rotation.x=-Math.PI/2; r.position.set(0,0.02,i); scene.add(r);
      const r2=new THREE.Mesh(new THREE.PlaneGeometry(20,1200),roadMat); r2.rotation.x=-Math.PI/2; r2.position.set(i,0.02,0); scene.add(r2);
    }

    // District blocks
    for(let bx=-480; bx<=480; bx+=120){
      for(let bz=-480; bz<=480; bz+=120){
        if(Math.abs(bx)<60 && Math.abs(bz)<60) continue; // center plaza
        const positions=[[bx+40,bz+40],[bx-40,bz+40],[bx+40,bz-40],[bx-40,bz-40]];
        for(const [x,z] of positions){
          const style = Math.floor(Math.random()*3);
          const w=14+Math.random()*10, h= (style===0?25+Math.random()*20 : 8+Math.random()*12), d=14+Math.random()*10;
          makeBuilding(x,z,w,h,d, colors[Math.floor(Math.random()*colors.length)], style);
        }
      }
    }

    // center plaza
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(100,100), new THREE.MeshStandardMaterial({color:0xccccaa}));
    plaza.rotation.x=-Math.PI/2; plaza.position.set(0,0.03,0); scene.add(plaza);

    // market stalls
    for(let i=0;i<40;i++){
      const x=(Math.random()-0.5)*300, z=(Math.random()-0.5)*300;
      const stall=new THREE.Mesh(new THREE.BoxGeometry(6,3,4), new THREE.MeshStandardMaterial({color:0xcc8844}));
      stall.position.set(x,1.5,z); scene.add(stall);
      const roof=new THREE.Mesh(new THREE.BoxGeometry(7,0.3,5), new THREE.MeshStandardMaterial({color:0xff5533}));
      roof.position.set(x,3.2,z); scene.add(roof);
    }

    // street furniture: lamps
    for(let i=-560;i<=560;i+=80){
      for(const z of [-10,10]){
        const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,6), new THREE.MeshStandardMaterial({color:0x333333}));
        pole.position.set(i,3,z); scene.add(pole);
        const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.6,8,8), new THREE.MeshStandardMaterial({color:0xffffcc,emissive:0xffffaa}));
        lamp.position.set(i,6.2,z); scene.add(lamp);
      }
    }

    // trees
    for(let i=0;i<60;i++){
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.8,4), new THREE.MeshStandardMaterial({color:0x5a3a1a}));
      const x=(Math.random()-0.5)*1000, z=(Math.random()-0.5)*1000;
      trunk.position.set(x,2,z); scene.add(trunk);
      const leaves=new THREE.Mesh(new THREE.SphereGeometry(3+Math.random()*2,8,8), new THREE.MeshStandardMaterial({color:0x2d5a2d}));
      leaves.position.set(x,6,z); leaves.castShadow=true; scene.add(leaves);
    }
  }
}
