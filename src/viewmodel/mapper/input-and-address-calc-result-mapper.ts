import type { AddressCalcResult } from "../../model/address-calc-result";
import { AddressCalcViewModel } from "../address-calc-view-model";

export class InputAndAddressCalcResultMapper {
  toViewModel(param: { inputAddress: string; model: AddressCalcResult }): AddressCalcViewModel {
    const vm = new AddressCalcViewModel();
    vm.setAddress(param.inputAddress);
    vm.setNetwork(param.model.getNetwork().toString());
    vm.setBroadcast(param.model.getBroadcast()?.toString() ?? '');
    vm.setHostCount(param.model.getEnabledHostcount());
    return vm;
  }
}