class Ray {
  constructor(origin, direction) {
    this.origin = origin;
    this.direction = direction.normalize();
  }

  at(target) {
    return this.origin.add(this.direction.mul(target));
  }
}

export default Ray;