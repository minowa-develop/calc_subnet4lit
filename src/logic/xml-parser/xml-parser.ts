import { XMLParser, type X2jOptions } from "fast-xml-parser";

const options: X2jOptions = {
  ignoreDeclaration: true,
  ignoreAttributes: false,
};

export class XmlParser {
  public static parse<T>(xml: string): T {
    const parser = new XMLParser(options);
    return parser.parse(xml);
  }
}