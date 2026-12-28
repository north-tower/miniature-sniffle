import { CogIcon } from "@sanity/icons/Cog";
import { PackageIcon } from "@sanity/icons/Package";
import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("AfyaGold")
    .items([
      S.listItem()
        .title("Products")
        .icon(PackageIcon)
        .schemaType("product")
        .child(S.documentTypeList("product").title("Products")),
      S.divider(),
      S.listItem()
        .title("Site Settings")
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings"),
        ),
    ]);
