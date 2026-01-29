import Sphere from "../objects/Sphere";
import Ray from "./Ray";
import Vector3d from "./Vector3d";
import Scene from "./Scene";

class Renderer {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  render() {
    // Create a canvas element
    const canvas = document.createElement("canvas");
    canvas.width = this.width;
    canvas.height = this.height;
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext("2d");  
    const scene = this.createScene();
    
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const ray = this.createRay(x, y);
        const colorValue = scene.trace(ray);
        ctx.fillStyle = `rgb(${colorValue}, ${colorValue}, ${colorValue})`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  createScene() {
    const sphere = new Sphere(new Vector3d(0, 0, -5), 1);
    const sphere2 = new Sphere(new Vector3d(2, 0, -5), 1);
    const lightDirection = new Vector3d(1, -5, 1);
    return new Scene([sphere, sphere2], lightDirection);
  }

  createRay(x, y) {
    const origin = new Vector3d(0, 0, 0);
    const fov = 60 * (Math.PI / 180); // Convert degrees to radians
    const aspectRatio = this.width / this.height;
    const scale = Math.tan(fov/2);
    const direction = new Vector3d(
      (x - this.width / 2) / this.width * aspectRatio * scale,
      (y - this.height / 2) / this.height * scale,
      -1 // Assuming the camera looks down the negative Z-axis
    );
    return new Ray(origin, direction);
  }
}

export default Renderer;