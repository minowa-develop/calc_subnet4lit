import type { AddressCalcViewModel } from "../../viewmodel/address-calc-view-model";

export class AddressCalcViewModelValidator {
  public static validate(viewModel: AddressCalcViewModel): boolean {
    const address = viewModel.getAddress();
    if(address != null && /^(\d{1,3}\.){3}\d{1,3}\/(\d|[1-2]\d|3[0-2])$/.test(address)){
      return true;
    }
    return false;
  }
}