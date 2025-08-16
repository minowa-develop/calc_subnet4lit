import type { IPAddress } from "./ip-address";

export class AddressCalcResult {
  private readonly network: IPAddress;
  private readonly broadcast: IPAddress | undefined;
  private readonly enabledHostcount: number;

  public getNetwork(): IPAddress {
    return this.network;
  }
  public getEnabledHostcount(): number {
    return this.enabledHostcount;
  }
  public getBroadcast(): IPAddress | undefined {
    return this.broadcast;
  }

  constructor(network: IPAddress, enabledHostcount: number, broadcast? : IPAddress){
    this.network = network;
    this.broadcast = broadcast;
    this.enabledHostcount = enabledHostcount;
  }
}