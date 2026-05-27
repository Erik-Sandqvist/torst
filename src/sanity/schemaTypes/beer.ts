import { defineField, defineType } from "sanity"

export const beer = defineType({
  name: "beer",
  title: "Öl",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Namn",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "style",
      title: "Stil",
      type: "string",
      description: "T.ex. IPA, Lager, Stout, Pale Ale",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Beskrivning",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "abv",
      title: "ABV (%)",
      type: "number",
      validation: (Rule) => Rule.min(0).max(100),
    }),
    defineField({
      name: "price",
      title: "Pris (kr)",
      type: "number",
    }),
    defineField({
      name: "available",
      title: "Tillgänglig nu",
      type: "boolean",
      initialValue: true,
      description: "Avmarkera för att dölja från menyn",
    }),
    defineField({
      name: "order",
      title: "Sorteringsordning",
      type: "number",
      description: "Lägre nummer visas först",
    }),
  ],
  orderings: [
    {
      title: "Sorteringsordning",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "style" },
  },
})
