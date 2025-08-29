import { LitElement,  html } from 'lit'
import { customElement, property, query, state } from 'lit/decorators.js'
import '@shoelace-style/shoelace/dist/components/alert/alert.js';
import '@shoelace-style/shoelace/dist/components/input/input.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/switch/switch.js';
import type SlInput from '@shoelace-style/shoelace/dist/components/input/input.js';
import '@shoelace-style/shoelace/dist/themes/light.css';
import { AddressCalcViewModel } from '../viewmodel/address-calc-view-model';
import { XmlMapper } from '../viewmodel/mapper/xml-mapper';
import { InputAndAddressCalcResultMapper } from '../viewmodel/mapper/input-and-address-calc-result-mapper';
import { Torster } from '../logic/torster';
import { Downloader } from '../logic/downloader';
import { MyFileReader } from '../logic/file-reader';
import { XmlBuilder } from '../logic/xml-parser/xml-builder';
import { XmlParser } from '../logic/xml-parser/xml-parser';
import { AddressCalcViewModelValidator } from '../logic/validator/address-calc-view-model-validator';
import { IPAddressCalculatorFactory } from '../logic/calculate/ipaddress-calculator-factory';
import { Cidr } from '../model/cidr';
import type { XmlStructure } from '../model/xml-structure';

const TAG = 'my-address-calc';

@customElement(TAG)
export class MyAddressCalc extends LitElement {
  @property({type: String}) private address: string | undefined;
  @state() private viewModel: AddressCalcViewModel = new AddressCalcViewModel();

  @query('#input') private readonly input!: SlInput;
  @query('#file') private readonly file!: HTMLInputElement;
  @query('#check') private readonly check!: HTMLInputElement;

  connectedCallback(): void {
    super.connectedCallback();
    if (this.address != null) this.viewModel.setAddress(this.address);
  }

  /** アドレス計算 */
  private calc(): void {
    // validate
    if (!AddressCalcViewModelValidator.validate(this.viewModel)) {
      const torst = new Torster('<strong>Error</strong> CIDR形式に不備があります');
      torst.toast(this);
      return;
    }

    // calc
    const cidr = new Cidr(this.viewModel.getAddress());
    const calculator = IPAddressCalculatorFactory.create(cidr)
    const resultMapper = new InputAndAddressCalcResultMapper();
    this.viewModel = resultMapper.toViewModel({
      inputAddress: this.input.value,
      model: calculator.calc(cidr)
    });
  }

  /** 設定ファイル出力 */
  private output(): void {
    const mapper = new XmlMapper();
    const xml = XmlBuilder.build(mapper.toModel(this.viewModel));
    Downloader.download('address_calc.xml', xml);
    const torst = new Torster('<strong>NOTIFICATION</strong> ファイルをダウンロードしました');
    torst.toast(this);
  }

  /**
   * フォーム上のファイル読み込み
   * @returns 実質戻り値なし
   */
  private async loadFile(): Promise<void> {
    // get file contents
    const content = await MyFileReader.read(this.file);
    if (!content) return;

    // parse
    const xml = XmlParser.parse<XmlStructure>(content);

    // debug torst show
    const torst = new Torster(JSON.stringify(xml), 2000);
    torst.toast(this);

    // set view model
    const mapper = new XmlMapper();
    this.viewModel = mapper.toViewModel(xml);
  }

  /** ViewModelのプロパティ表示 */
  private showDetail(): void {
    const message = `<strong>ViewModel Details</strong><br>
      Type: ${this.viewModel.getType()}<br>
      Address: ${this.viewModel.getAddress()}<br>
      NetworkAddress: ${this.viewModel.getNetwork()}<br>
      BroadcastAddress: ${this.viewModel.getBroadcast()}<br>
      Enabled hosts: ${this.viewModel.getHostCount()}<br>
      checked: ${this.viewModel.getChecked()}<br>`
    const torst = new Torster(message);
    torst.toast(this);
  }

  /** switch動作確認用 */
  private toggle(): void {
    this.viewModel = Object.assign(new AddressCalcViewModel(), this.viewModel, {
      checked: this.check.checked
    });
  }

  render() {
    return html`
      <form id="form">
        ファイル選択 <input id="file" type="file" />
        <sl-button type="button" size="small" pill @click=${this.loadFile}>read</sl-button>
        <sl-input id="input" name="address" value=${this.viewModel.getAddress()} size="small" pill clearable @sl-change=${() => this.viewModel.setAddress(this.input.value)}></sl-input>

        <sl-button type="button" size="small" pill @click=${this.calc}>calc</sl-button>
        <sl-button type="button" size="small" pill @click=${() => this.viewModel = new AddressCalcViewModel()}>init</sl-button>
        <sl-button type="button" size="small" pill @click=${this.output}>output</sl-button>
        <sl-button type="button" size="small" pill @click=${this.showDetail}>show detail</sl-button>
      </form>
      <br>
      Type: ${this.viewModel.getType()}<br>
      NetworkAddress: ${this.viewModel.getNetwork()}<br>
      BroadcastAddress: ${this.viewModel.getBroadcast()}<br>
      Enabled hosts: ${this.viewModel.getHostCount()}<br>

      <sl-switch id="check" ?checked=${this.viewModel.getChecked()} @sl-change=${this.toggle}>${this.viewModel.getChecked()}</sl-switch>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [TAG]: MyAddressCalc
  }
}