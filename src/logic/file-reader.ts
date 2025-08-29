/** FileReaderだと既存のやつとバッティングするのでMyを付けた */
export class MyFileReader {
  /**
   * inputのFileで指定されたファイルの内容を取得する
   * @param input <input type="file">のエレメント
   * @returns ファイルの内容
   */
  public static read(input: HTMLInputElement): Promise<string | undefined> {
    const file = input.files?.[0];
    if (!file) return Promise.resolve(undefined);

    return file.text(); // ← Promise<string> をそのまま返す
  }
}
