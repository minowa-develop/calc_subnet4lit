export interface IPAddress {
  octets: Array<number>;

  /** アドレスのタイプを返す */
  getType(): string;

  /**
   * 指定のオクテットを返す
   * @param index
   */
  getOctet(index: number): number;

  /**
   * 先頭から引数値までのオクテットを返す、
   * @param endindex 未指定の場合は全てのオクテットを返す
   */
  getOctets(endindex?: number): Array<number>;

  toString():string;
}