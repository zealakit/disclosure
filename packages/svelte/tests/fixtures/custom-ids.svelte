<script lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../dist/index.js";
</script>

<Collapsible defaultOpen animation={false}>
  <CollapsibleTrigger id="svelte-col-trigger">Toggle</CollapsibleTrigger>
  <CollapsibleContent id="svelte-col-content">Panel</CollapsibleContent>
</Collapsible>

<Accordion type="single" defaultValue="a" animation={false}>
  <AccordionItem value="a">
    <AccordionTrigger id="svelte-acc-trigger">Alpha</AccordionTrigger>
    <AccordionContent id="svelte-acc-content">Alpha content</AccordionContent>
  </AccordionItem>
</Accordion>
