import { IPv4Address } from "./ipv4-address";
import type { IPAddress } from "./ip-address";

export class IPAddressFactory {
  public static create(address: string | Array<number>): IPAddress {
    if (IPAddressFactory.isIPv4String(address) || IPAddressFactory.isIPv4Array(address)) {
      return new IPv4Address(address);
    }
    return new IPv4Address(address);
  }

  private static isIPv4String(value: unknown): value is string {
    return typeof value === 'string' && /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(value);
  }
  private static isIPv4Array(value: unknown): value is Array<number> {
    return Array.isArray(value) && value.length === 4;
  }
}