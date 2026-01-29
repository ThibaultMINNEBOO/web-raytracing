class Scene {
  constructor(objects, lightDirection) {
    this.objects = objects;
    this.lightDirection = lightDirection.normalize();
  }

  trace(ray) {
    let closestT = Infinity;
    let closestObject = null;

    for (const object of this.objects) {
      const t = object.intersect(ray);

      if (t !== null && t < closestT) {
        closestT = t;
        closestObject = object;
      }
    }

    if (!closestObject) {
      return 0; // No intersection, return background color or intensity
    }

    const intersectionPoint = ray.at(closestT);
    const normal = closestObject.normal(intersectionPoint);
    const intensity = Math.max(0, normal.dot(this.lightDirection));

    return Math.floor(intensity * 255);
  }
}

export default Scene;