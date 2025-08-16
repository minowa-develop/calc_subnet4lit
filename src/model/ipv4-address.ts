import type { IPAddress } from "./ip-address";

export class IPv4Address implements IPAddress {
  readonly octets: Array<number> = [];

  constructor(address: string | Array<number>) {
    if (typeof address === 'string') {
      this.octets = address.split('.').map((value: string) => Number.parseInt(value, 10));
    } else if (Array.isArray(address)) {
      this.octets = address;
    }
  }

  public getType(): string {
    return 'IPv4';
  }

  public getOctet(index: number): number {
    return this.octets[index];
  }
  public getOctets(endindex?: number): Array<number> {
    if(endindex == null) {
      return this.octets;
    }
    return this.octets.slice(0, endindex);
  }

  public toString(): string {
    return this.octets.join('.');
  }
}