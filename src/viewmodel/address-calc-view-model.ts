export class AddressCalcViewModel {
  // input fields
  private address: string = '198.51.100.0/24';
  private checked: boolean = true;

  // view only fields
  private network: string | undefined;
  private hostCount: number | undefined;
  private broadcast: string | undefined;
  private type: string | undefined;

  public getAddress(): string {
    return this.address;
  }
  public setAddress(address: string): void {
    this.address = address;
  }

  public getChecked(): boolean {
    return this.checked;
  }
  public setChecked(checked: boolean): void {
    this.checked = checked;
  }

  public getNetwork(): string | undefined {
    return this.network;
  }
  public setNetwork(network: string): void {
    this.network = network;
  }

  public getHostCount(): number | undefined {
    return this.hostCount;
  }
  public setHostCount(hostCount: number): void {
    this.hostCount = hostCount;
  }

  public getBroadcast(): string | undefined {
    return this.broadcast;
  }
  public setBroadcast(broadcast: string): void {
    this.broadcast = broadcast;
  }

  public getType(): string | undefined {
    return this.type;
  }
  public setType(type: string): void {
    this.type = type;
  }
}