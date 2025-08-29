import type { Cidr } from "../../model/cidr";
import { IPv4Address } from "../../model/ipv4-address";
import { IPv4AddressCalculator } from "./ipv4-address-calculator";
import type { IPAddressCaluculator } from "./ip-address-calculator";

export class IPAddressCalculatorFactory {
  public static create(cidr: Cidr): IPAddressCaluculator {
    if (cidr.getAddress() instanceof IPv4Address) {
      return new IPv4AddressCalculator();
    }
    return new IPv4AddressCalculator();
  }
}