<script lang="ts">
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../dist/index.js";

let forceMount = $state(false);
</script>

<button type="button" onclick={() => (forceMount = !forceMount)}>Force</button>
<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent {forceMount}>Panel</CollapsibleContent>
</Collapsible>
