import {
  Combobox as KCombobox,
  Combobox,
  ComboboxRootProps,
} from "@kobalte/core/combobox";
import { FieldProps } from "./Field";
import { ComponentProps, createEffect, createSignal, For, Show } from "solid-js";
import Icon from "../Icon/Icon";
import cx from "classnames";
import { Typography } from "@/src/components/Typography/Typography";
import {
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemLabel,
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

export type MachineTagsProps = FieldProps & ComboboxRootProps<MachineTag> & {
  input: ComponentProps<"select">
};

const uniqueOptions = (options: MachineTag[]) => {
  const record: Record<string, MachineTag> = {};
  options.forEach((option) => {
    record[option.value] = option;
  });
  return Object.values(record);
};

const sortedOptions = (options: MachineTag[]) => {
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

export const MachineTags = (props: MachineTagsProps) => {
  // options which are applied to all machines and cannot be interacted with
  const alwaysOptions = [{ value: "All", disabled: true }];

  const [selectedOptions, setSelectedOptions] = createSignal<MachineTag[]>([
    ...alwaysOptions,
    ...((props.defaultValue as MachineTag[]) || []),
  ]);

  const [availableOptions, setAvailableOptions] = createSignal<MachineTag[]>(
    sortedOptions([
      ...alwaysOptions,
      ...((props.defaultValue as MachineTag[]) || []),
    ]),
  );

  const _setAvailableOptions = (options: MachineTag[] | null) => {
    if (options === null) setAvailableOptions([...alwaysOptions]);

    setAvailableOptions(
      sortedOptions(uniqueOptions([...alwaysOptions, ...(options || [])])),
    );
  };

  const _setSelectedOptions = (options: MachineTag[] | null) => {
    if (options === null) setSelectedOptions([...alwaysOptions]);

    setSelectedOptions(
      sortedOptions(uniqueOptions([...alwaysOptions, ...(options || [])])),
    );
  };

  const addSelectedOption = (option: MachineTag) => {
    _setAvailableOptions([...availableOptions(), option]);

    setSelectedOptions(
      sortedOptions(uniqueOptions([...selectedOptions(), option])),
    );
  };

  const removeSelectedOption = (option: MachineTag) => {
    setSelectedOptions(
      selectedOptions().filter((o) => o.value !== option.value),
    );
  };

  createEffect(() => {
    console.log("selectedOptions", selectedOptions());
    console.log("availableOptions", availableOptions());
  });

  const align = () => {
    if (props.readOnly) {
      return "center";
    } else {
      return props.orientation === "horizontal" ? "start" : "center";
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();

      const input = event.currentTarget as HTMLInputElement;
      if (input.value === "") return;

      addSelectedOption({ value: input.value });

      input.value = "";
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
      value={selectedOptions()}
      options={availableOptions()}
      optionValue="value"
      optionTextValue="value"
      optionLabel="value"
      optionDisabled="disabled"
      itemComponent={ItemComponent}
      onChange={_setSelectedOptions}
      placeholder="Enter a tag name"
    >
      <Orienter orientation={props.orientation} align={align()}>
        <Label
          labelComponent={Combobox.Label}
          descriptionComponent={Combobox.Description}
          {...props}
        />

        <KCombobox.HiddenSelect {...props.input} />

        <Combobox.Control<MachineTag> class="control">
          <div class="selected-options">
            <For each={selectedOptions()}>
              {(option) => (
                <Tag
                  label={option.value}
                  inverted={props.inverted}
                  action={
                    option.disabled || props.disabled || props.readOnly
                      ? undefined
                      : {
                          icon: "Close",
                          onClick: () => removeSelectedOption(option),
                        }
                  }
                />
              )}
            </For>
            <Show when={!props.readOnly}>
              <div class="input-container">
                <Combobox.Input onKeyDown={onKeyDown} />
                <Combobox.Trigger class="trigger">
                  <Combobox.Icon class="icon">
                    <Icon
                      icon="Expand"
                      inverted={!props.inverted}
                      size="100%"
                    />
                  </Combobox.Icon>
                </Combobox.Trigger>
              </div>
            </Show>
          </div>
        </Combobox.Control>
      </Orienter>

      <Combobox.Portal>
        <Combobox.Content class="machine-tags-content">
          <Combobox.Listbox class="listbox" />
        </Combobox.Content>
      </Combobox.Portal>
    </Combobox>
  );
};
