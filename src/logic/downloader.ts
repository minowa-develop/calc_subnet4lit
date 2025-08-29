export class Downloader {
  /**
   * ファイルとしてダウンロード
   * @param filename 出力するファイル名
   * @param data ファイルの内容
   */
  public static download(filename: string, data: string): void {
    const blob = new Blob([data], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  }
}