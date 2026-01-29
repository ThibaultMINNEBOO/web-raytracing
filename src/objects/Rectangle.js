class Rectangle {
  constructor(origin, u, v) {
    this.origin = origin;
    this.u = u;
    this.v = v;
  }

  intersect(ray) {
    const n = this.u.cross(this.v).normalize();
  }

  normal(point) {
    // Implement normal calculation for the rectangle
  }
}

export default Rectangle;