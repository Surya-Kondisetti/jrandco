import { Component, ElementRef, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
})
export class HeroComponent implements OnInit, AfterViewInit {
  title = 'Modern Legal Solutions for the Digital Age';
  description = 'Expert legal services tailored to your needs with transparent pricing and dedicated support.';

  @ViewChild('canvasContainer', { static: false }) canvasContainer!: ElementRef;

  private object: THREE.Group | null = null;

  constructor() {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.init3DModel();
  }

  init3DModel() {
    const scene = new THREE.Scene();
    const width = this.canvasContainer.nativeElement.clientWidth;
    const height = this.canvasContainer.nativeElement.clientHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
    camera.position.set(0, 100, 800);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    this.canvasContainer.nativeElement.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(0, 200, 100);
    scene.add(directionalLight);

    
    const loader = new OBJLoader();
    loader.load('assets/modles/law_balance1.obj', (object) => {

      object.scale.set(280, 280, 280); // Adjust scale as needed
      object.position.set(0, 0, 0); // Center the object

      object.traverse((child: any) => {
        if (child instanceof THREE.Mesh) {
          child.material = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            roughness: 0.6,
            metalness: 0.2,
          });
        }
      });

      this.object = object;
      scene.add(object);
    }, undefined, (error) => {
      console.error('Error loading OBJ model:', error);
    });

    const animate = () => {
      requestAnimationFrame(animate);


      if (this.object) {
        this.object.rotation.y += 0.01;
      }

      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('resize', () => {
      const newWidth = this.canvasContainer.nativeElement.clientWidth;
      const newHeight = this.canvasContainer.nativeElement.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    });
  }
}
