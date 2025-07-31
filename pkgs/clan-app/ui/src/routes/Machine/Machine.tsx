import { RouteSectionProps, useNavigate } from "@solidjs/router";
import { SidebarPane } from "@/src/components/Sidebar/SidebarPane";
import { navigateToClan, useClanURI, useMachineName } from "@/src/hooks/clan";
import { Show } from "solid-js";
import { SectionGeneral } from "./SectionGeneral";
import { useMachineQuery } from "@/src/hooks/queries";
import { SectionTags } from "@/src/routes/Machine/SectionTags";

export const Machine = (props: RouteSectionProps) => {
  const navigate = useNavigate();
  const clanURI = useClanURI();

  const onClose = () => {
    // go back to clan route
    navigateToClan(navigate, clanURI);
  };

  const machineName = useMachineName();
  const machineQuery = useMachineQuery(clanURI, machineName);

  const sidebarPane = (machineName: string) => {
    const machineQuery = useMachineQuery(clanURI, machineName);

    const sectionProps = { clanURI, machineName, machineQuery };

    return (
      <SidebarPane title={machineName} onClose={onClose}>
        <SectionGeneral {...sectionProps} />
        <SectionTags {...sectionProps} />
      </SidebarPane>
    );
  }

  return (
    <Show when={useMachineName()} keyed>
      {sidebarPane(useMachineName())}
    </Show>
  );
};
