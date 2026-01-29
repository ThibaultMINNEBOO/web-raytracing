class Vector3d {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  add(vector) {
    return new Vector3d(this.x + vector.x, this.y + vector.y, this.z + vector.z);
  }

  sub(vector) {
    return new Vector3d(this.x - vector.x, this.y - vector.y, this.z - vector.z);
  }

  mul(scalar) {
    return new Vector3d(this.x * scalar, this.y * scalar, this.z * scalar);
  }

  dot(vector) {
    return this.x * vector.x + this.y * vector.y + this.z * vector.z;
  }

  length() {
    return Math.sqrt(this.dot(this));
  }

  normalize() {
    const len = this.length();
    return this.mul(1 / len);
  }
}

export default Vector3d;