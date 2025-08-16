import type { IPAddress } from "./ip-address";
import { IPAddressFactory } from "./ip-address-factory";

export class Cidr {
  private address: IPAddress;
  private prefix: number;

  constructor(cidr: string){
    const splited = cidr.split('/');
    this.address = IPAddressFactory.create(splited[0]);
    this.prefix = Number.parseInt(splited[1]);
  }

  public getAddress(): IPAddress {
    return this.address;
  }

  public getPrefix(): number {
    return this.prefix;
  }

  public toString(): string {
    return `${this.address.toString()}/${this.prefix}`;
  }
}