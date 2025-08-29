import { AddressCalcResult } from "../../model/address-calc-result";
import type { Cidr } from "../../model/cidr";
import { IPAddressFactory } from "../../model/ip-address-factory";
import type { IPAddressCaluculator } from "./ip-address-calculator";


export class IPv4AddressCalculator implements IPAddressCaluculator {
  public calc(cidr: Cidr): AddressCalcResult {
    const address = cidr.getAddress().getOctets();
    const prefix = cidr.getPrefix();

    const targetOctetIndex = Math.floor(prefix / 8) ;
    const addressInTargetOctet = address[targetOctetIndex];

    const hostbitsInTargetOctet = 8 - (prefix % 8);
    const hostCountInOctet = 2**(hostbitsInTargetOctet);
    const enabledHostcount = 2**(32-prefix)-2

    const subnetCount = Math.floor(addressInTargetOctet / hostCountInOctet)

    // calc network
    const networkAddressArr = [...address];
    networkAddressArr[targetOctetIndex] = subnetCount * hostCountInOctet;
    const network = IPAddressFactory.create(this.paddingArray(networkAddressArr, targetOctetIndex+1, 0));

    // calc broadcast
    const broadAddressArr = [...address];
    broadAddressArr[targetOctetIndex] = (subnetCount+1) * hostCountInOctet-1 ;
    const broadcast = IPAddressFactory.create(this.paddingArray(broadAddressArr, targetOctetIndex+1, 255));

    return new AddressCalcResult(network, enabledHostcount, broadcast);
  }

  private paddingArray(src: Array<number>, fromIndex: number, fillValue: number): Array<number> {
    return src.map((octet: number, idx: number) => idx >= fromIndex? fillValue : octet);
  }
}