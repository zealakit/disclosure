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

<Accordion type="single" defaultValue="one">
  <AccordionItem value="one">
    <AccordionTrigger>One</AccordionTrigger>
    <AccordionContent>First</AccordionContent>
  </AccordionItem>
  <AccordionItem value="two">
    <AccordionTrigger>Two</AccordionTrigger>
    <AccordionContent>Second</AccordionContent>
  </AccordionItem>
</Accordion>
<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Panel</CollapsibleContent>
</Collapsible>
