class Sphere {
  constructor(center, radius) {
    this.center = center;
    this.radius = radius;
  }

  intersect(ray) {
    const oc = ray.origin.sub(this.center);
    const direction = ray.direction;

    const a = direction.dot(direction);
    const b = 2 * oc.dot(direction);
    const c = oc.dot(oc) - this.radius * this.radius;

    const discriminant = b * b - 4 * a * c;

    if (discriminant < 0) {
      return null;
    }

    const t1 = (-b - Math.sqrt(discriminant)) / (2 * a);
    const t2 = (-b + Math.sqrt(discriminant)) / (2 * a);

    const nearestT = Math.min(t1, t2);

    if (nearestT < 0) {
      return null;
    }

    return nearestT;
  }

  normal(point) {
    return point.sub(this.center).normalize();
  }
}

export default Sphere;