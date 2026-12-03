import { Entity } from './Entity.js';
import { ASSETS } from '../config/assets.js';
export class Pig extends Entity {

  constructor(x, y, radius, color) {
    super('pig', x, y);
    this.radius = radius;
    this.color = color;

    this.body = Matter.Bodies.circle(
      x,
      y, 
      this.radius, 
      { 
        restitution: 0.1, //moins de rebondissement que l'oiseau 
        density: 0.01,      
        friction: 0.3,    // frottement au glissement
        inertia: Infinity,
        frictionAir: 0.02, 
        render: { 
          fillStyle: this.color,
          sprite: {
            texture: ASSETS.pig,
            xScale: 0.4,
            yScale: 0.4,
          }
        }
      }
    );
    this.body.label = 'pig'; // label pour identifier le corps
    this.body.isActive = true; // le cochon est actif au départ
  }
}