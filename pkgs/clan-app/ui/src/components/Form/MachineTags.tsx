import {
  Combobox as KCombobox,
  Combobox,
  ComboboxRootProps,
} from "@kobalte/core/combobox";
import { FieldProps } from "./Field";
import { Accessor, createSignal, For, Show } from "solid-js";
import Icon from "../Icon/Icon";
import cx from "classnames";
import { Typography } from "@/src/components/Typography/Typography";
import {
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemLabel,
  ComboboxProps,
} from "@/src/components/Form/Combobox";
import { a as CollectionNode } from "@kobalte/core/dist/types-f8ae18e5";
import { Tag } from "@/src/components/Tag/Tag";

import "./MachineTags.css";
import { Label } from "@/src/components/Form/Label";
import { Orienter } from "@/src/components/Form/Orienter";

interface MachineTag {
  value: string;
  disabled?: boolean;
}

export type MachineTagsProps = FieldProps & ComboboxRootProps<MachineTag> & {};

const deduplicateOptions = (options: MachineTag[]) => {
  return options.filter((option, index) => {
    return options.findIndex((o) => o.value === option.value) === index;
  });
};

const sortOptions = (options: MachineTag[]) => {
  return options.sort((a, b) => {
    if (a.disabled && !b.disabled) return -1;
    return a.value.localeCompare(b.value);
  });
};

const ItemComponent = (props: { item: CollectionNode<MachineTag> }) => {
  return (
    <ComboboxItem item={props.item} class="item">
      <ComboboxItemLabel>
        <Typography hierarchy="body" size="xs" weight="bold">
          {props.item.textValue}
        </Typography>
      </ComboboxItemLabel>
      <ComboboxItemIndicator class="item-indicator">
        <Icon icon="Checkmark" />
      </ComboboxItemIndicator>
    </ComboboxItem>
  );
};

const Control = (props: {
  inverted?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) => (
  <Combobox.Control<MachineTag> class="control">
    {(state) => (
      <div class="selected-options">
        <For each={state.selectedOptions()}>
          {(option) => (
            <Tag
              label={option.value}
              inverted={props.inverted}
              action={
                option.disabled || props.disabled || props.readOnly
                  ? undefined
                  : {
                      icon: "Close",
                      onClick: () => state.remove(option),
                    }
              }
            />
          )}
        </For>
        <Show when={!props.readOnly}>
          <div class="input-container">
            <Combobox.Input />
            <Combobox.Trigger class="trigger">
              <Combobox.Icon class="icon">
                <Icon icon="Expand" inverted={!props.inverted} size="100%" />
              </Combobox.Icon>
            </Combobox.Trigger>
          </div>
        </Show>
      </div>
    )}
  </Combobox.Control>
);

export const MachineTags = (props: MachineTagsProps) => {
  // options which are applied to all machines and cannot be interacted with
  const alwaysOptions = [{ value: "All", disabled: true }];

  const [options, setOptions] = createSignal<MachineTag[]>(
    sortOptions([
      ...alwaysOptions,
      ...((props.defaultValue as MachineTag[]) || []),
    ]),
  );

  const _setOptions = (options: MachineTag[] | null) => {
    if (options === null) setOptions([]);
    setOptions(
      sortOptions(deduplicateOptions([...alwaysOptions, ...(options || [])])),
    );
  };

  const align = () => {
    if (props.readOnly) {
      return "center";
    } else {
      return props.orientation === "horizontal" ? "start" : "center";
    }
  };

  return (
    <Combobox<MachineTag>
      multiple
      class={cx("form-field", "machine-tags", props.size, props.orientation, {
        inverted: props.inverted,
        ghost: props.ghost,
      })}
      {...props}
      itemComponent={ItemComponent}
      defaultValue={options()}
      value={options()}
      optionLabel={(option) => option.value}
      optionTextValue="value"
      options={options()}
      onChange={_setOptions}
      placeholder="Tag a machine"
    >
      <Orienter orientation={props.orientation} align={align()}>
        <Label
          labelComponent={Combobox.Label}
          descriptionComponent={Combobox.Description}
          {...props}
        />

        {/*<KCombobox.HiddenSelect {...props.input} />*/}

        <Control
          inverted={props.inverted}
          readOnly={props.readOnly}
          disabled={props.disabled}
        />
      </Orienter>

      <Combobox.Portal>
        <Combobox.Content class="machine-tags-content">
          <Combobox.Listbox class="listbox" />
        </Combobox.Content>
      </Combobox.Portal>
    </Combobox>
  );
};
