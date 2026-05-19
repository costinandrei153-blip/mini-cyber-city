import * as THREE from 'three';

import { OrbitControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js';

import { GLTFLoader } from 'https://unpkg.com/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x020412);

scene.fog = new THREE.Fog(0x020412, 60, 180);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(35, 22, 35);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.shadowMap.enabled = true;

renderer.shadowMap.type =
    THREE.PCFSoftShadowMap;

document.body.appendChild(
    renderer.domElement
);

const controls =
    new OrbitControls(
        camera,
        renderer.domElement
    );

controls.enableDamping = true;

controls.dampingFactor = 0.05;

controls.target.set(0, 5, 0);

controls.minDistance = 15;

controls.maxDistance = 120;

controls.minPolarAngle = 0;

controls.maxPolarAngle = Math.PI;

controls.update();

const ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        0.35
    );

scene.add(ambientLight);

const moonLight =
    new THREE.DirectionalLight(
        0xaaccff,
        1.4
    );

moonLight.position.set(
    20,
    40,
    10
);

moonLight.castShadow = true;

scene.add(moonLight);

const pinkLight =
    new THREE.PointLight(
        0xff00ff,
        10,
        80
    );

pinkLight.position.set(
    -20,
    8,
    0
);

scene.add(pinkLight);

const blueLight =
    new THREE.PointLight(
        0x00ffff,
        10,
        80
    );

blueLight.position.set(
    20,
    8,
    10
);

scene.add(blueLight);

const ground =
    new THREE.Mesh(
        new THREE.PlaneGeometry(
            220,
            220
        ),
        new THREE.MeshStandardMaterial({
            color: 0x030816,
            metalness: 0.8,
            roughness: 0.25
        })
    );

ground.rotation.x = -Math.PI / 2;

ground.receiveShadow = true;

scene.add(ground);

const grid =
    new THREE.GridHelper(
        220,
        220,
        0x00ffff,
        0x002244
    );

grid.position.y = 0.01;

scene.add(grid);

const buildingColors = [
    0xff00ff,
    0x00ffff,
    0x2222aa,
    0x0055ff,
    0x6622aa,
    0x008888
];

for (let i = 0; i < 120; i++) {

    let x =
        (Math.random() - 0.5) * 170;

    let z =
        (Math.random() - 0.5) * 170;

    if (
        Math.abs(x) < 18 &&
        Math.abs(z) < 18
    ) {
        continue;
    }

    const width =
        Math.random() * 4 + 3;

    const height =
        Math.random() * 45 + 10;

    const depth =
        Math.random() * 4 + 3;

    const geometry =
        new THREE.BoxGeometry(
            width,
            height,
            depth
        );

    const material =
        new THREE.MeshStandardMaterial({
            color:
                buildingColors[
                    Math.floor(
                        Math.random() *
                        buildingColors.length
                    )
                ],
            emissive: 0x111111,
            metalness: 0.7,
            roughness: 0.3
        });

    const building =
        new THREE.Mesh(
            geometry,
            material
        );

    building.position.set(
        x,
        height / 2,
        z
    );

    building.castShadow = true;

    building.receiveShadow = true;

    scene.add(building);
}

const roadMaterial =
    new THREE.MeshBasicMaterial({
        color: 0xff00ff
    });

const road1 =
    new THREE.Mesh(
        new THREE.PlaneGeometry(
            12,
            180
        ),
        roadMaterial
    );

road1.rotation.x = -Math.PI / 2;

road1.position.y = 0.03;

scene.add(road1);

const road2 =
    new THREE.Mesh(
        new THREE.PlaneGeometry(
            180,
            12
        ),
        new THREE.MeshBasicMaterial({
            color: 0x00ffff
        })
    );

road2.rotation.x = -Math.PI / 2;

road2.position.y = 0.031;

scene.add(road2);

const arena =
    new THREE.Mesh(
        new THREE.RingGeometry(
            8,
            12,
            64
        ),
        new THREE.MeshBasicMaterial({
            color: 0xff00ff,
            side: THREE.DoubleSide
        })
    );

arena.rotation.x = -Math.PI / 2;

arena.position.y = 0.05;

scene.add(arena);

const drones = [];

for (let i = 0; i < 20; i++) {

    const drone =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                1.2,
                1.2,
                1.2
            ),
            new THREE.MeshStandardMaterial({
                color: 0x55ccff,
                emissive: 0x2266ff
            })
        );

    drone.position.set(
        (Math.random() - 0.5) * 80,
        Math.random() * 12 + 6,
        (Math.random() - 0.5) * 80
    );

    scene.add(drone);

    drones.push(drone);
}

const starsGeometry =
    new THREE.BufferGeometry();

const starsVertices = [];

for (let i = 0; i < 2500; i++) {

    starsVertices.push(
        (Math.random() - 0.5) * 600
    );

    starsVertices.push(
        Math.random() * 300
    );

    starsVertices.push(
        (Math.random() - 0.5) * 600
    );
}

starsGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        starsVertices,
        3
    )
);

const starsMaterial =
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.7
    });

const stars =
    new THREE.Points(
        starsGeometry,
        starsMaterial
    );

scene.add(stars);

const loader =
    new GLTFLoader();

let robot;

loader.load(
    './models/RobotExpressive.glb',

    function (gltf) {

        robot = gltf.scene;

        robot.scale.set(
            3,
            3,
            3
        );

        robot.position.set(
            0,
            0,
            0
        );

        scene.add(robot);
    }
);

function animate() {

    requestAnimationFrame(
        animate
    );

    const time =
        Date.now() * 0.001;

    drones.forEach(
        (drone, index) => {

            drone.position.y =
                6 +
                Math.sin(
                    time * 2 + index
                ) * 2;

            drone.rotation.x += 0.01;

            drone.rotation.y += 0.01;
        }
    );

    if (robot) {

        robot.rotation.y += 0.003;

        robot.position.y =
            Math.sin(time * 2) * 0.2;
    }

    controls.update();

    renderer.render(
        scene,
        camera
    );
}

animate();

window.addEventListener(
    'resize',
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
    }
);