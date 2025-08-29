import type { XmlStructure } from "../../model/xml-structure";
import { AddressCalcViewModel } from "../address-calc-view-model";

export class XmlMapper {
  toModel(viewModel: AddressCalcViewModel): XmlStructure {
    return { addressCalc: { address: viewModel.getAddress() } };
  }
  toViewModel(model: XmlStructure): AddressCalcViewModel {
    const vm = new AddressCalcViewModel();
    if (model.addressCalc?.address != null) {
      vm.setAddress(model.addressCalc.address);
    }
    return vm;
  }
}