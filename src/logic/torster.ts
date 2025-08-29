import SlAlert from "@shoelace-style/shoelace/dist/components/alert/alert.js";

/** AlertをTorst表示するためのテンプレート作成 */
export class Torster {
  private readonly alert = new SlAlert();

  /**
   * const
   * @param message 表示メッセージ(HTML)
   * @param duration 表示ミリ秒
   */
  constructor(message: string | Array<string>, duration: number=3000){
    if(Array.isArray(message)) {
      this.alert.innerHTML = message.join('<br>');
    }else{
      this.alert.innerHTML = message;
    }
    this.alert.duration = duration;
    this.alert.closable = true;
  }

  /**
   * トースト表示
   * @param element 土台となるelement
   */
  public toast(element: HTMLElement) {
    element.appendChild(this.alert);
    this.alert.toast();
  }
}