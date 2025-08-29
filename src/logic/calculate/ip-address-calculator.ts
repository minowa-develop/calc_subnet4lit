import type { AddressCalcResult } from "../../model/address-calc-result";
import type { Cidr } from "../../model/cidr";

export interface IPAddressCaluculator {
  calc(cidr: Cidr): AddressCalcResult;
}