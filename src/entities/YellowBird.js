import { Bird } from './Bird.js';
import { ASSETS } from '../config/assets.js';

export class YellowBird extends Bird {

  constructor(x, y, radius, color, isStatic) {
    super(x, y, radius, color, isStatic);
    this.color = color; 
    this.powerUsed = false;

    // corps physique Matter.js (cercle)
    this.body = Matter.Bodies.circle(
      x, 
      y, 
      this.radius, 
      {
        isStatic: isStatic,
        restitution: 0.3, // rebondissement
        density: 0.05,    // densité
        render: { 
          fillStyle: this.color,
          sprite: {
            texture: ASSETS.birds.yellow,
            xScale: 0.4,
            yScale: 0.4,
          }
         }
      }
    );
    this.body.label = 'bird'; // label pour identifier le corps
    this.body.isActive = true; 
    this.body.isLaunched = false;
  }
}