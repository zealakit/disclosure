<script lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../dist/index.js";
</script>

<Accordion type="single" animation={false}>
  <AccordionItem value="a">
    <AccordionTrigger>Alpha</AccordionTrigger>
    <AccordionContent>Alpha content</AccordionContent>
  </AccordionItem>
  <AccordionItem value="b" disabled>
    <AccordionTrigger>Beta</AccordionTrigger>
    <AccordionContent>Beta content</AccordionContent>
  </AccordionItem>
  <AccordionItem value="c">
    <AccordionTrigger>Gamma</AccordionTrigger>
    <AccordionContent>Gamma content</AccordionContent>
  </AccordionItem>
</Accordion>
