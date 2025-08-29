import { XMLBuilder, type XmlBuilderOptions } from "fast-xml-parser";

/** xml宣言記載内容 */
type Decoration = { encoding: string, version: string };

const declaration: Decoration = {
  encoding: 'UTF-8',
  version: '1.0'
};

const buildOptions: XmlBuilderOptions = {
  format: true,
  ignoreAttributes: false,
  suppressEmptyNode: true
};

/** 独自カスタマイズのXMLBuilder */
export class XmlBuilder {
  /**
   * JSONをXML形式に変換する
   * @param json jsonの内容
   * @returns xml構造string
   */
  public static build(json: Object): string {
    const builder = new XMLBuilder(buildOptions);
    // xml宣言付与
    const header = declaration != null ? XmlBuilder.makeXmlHeader(declaration) : '';
    // building
    return header + builder.build(json);
  }

  /** xml宣言箇所を作成 */
  private static makeXmlHeader(declaration: Decoration): string {
    return `<?xml version="${declaration.version}" encoding="${declaration.encoding}"?>\n`;
  }
}