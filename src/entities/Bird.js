import { Entity } from './Entity.js';

export class Bird extends Entity {

  constructor(x, y, radius, color, isStatic) {
    super('bird', x, y);
    this.radius = radius; // rayon 
    this.color = color; 

    // corps physique Matter.js (cercle)
    this.body = Matter.Bodies.circle(
      x, 
      y, 
      this.radius, 
      {
        isStatic: isStatic,
        restitution: 0.3, // rebondissement
        density: 0.05, // densité
        render: { 
          fillStyle: this.color,
          sprite: {
            texture: './src/assets/images/birdRed4.svg',
            xScale: 0.25,
            yScale: 0.25,

          }
         }
      }
    );
    this.body.label = 'bird'; // label pour identifier le corps
    this.body.isActive = true; 
    this.body.isLaunched = false;
  }

  usePower() {
    // méthode abstraite 
  }
}