import { Combobox } from "@kobalte/core/combobox";
import { FieldProps } from "./Field";
import { ComponentProps, createSignal, For, Show, splitProps } from "solid-js";
import Icon from "../Icon/Icon";
import cx from "classnames";
import { Typography } from "@/src/components/Typography/Typography";
import { Tag } from "@/src/components/Tag/Tag";

import "./MachineTags.css";
import { Label } from "@/src/components/Form/Label";
import { Orienter } from "@/src/components/Form/Orienter";
import { CollectionNode } from "@kobalte/core";

interface MachineTag {
  value: string;
  disabled?: boolean;
}

export type MachineTagsProps = FieldProps & {
  input: ComponentProps<"select">;
  name: string;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  defaultValue?: string[];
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
    <Combobox.Item item={props.item} class="item">
      <Combobox.ItemLabel>
        <Typography hierarchy="body" size="xs" weight="bold">
          {props.item.textValue}
        </Typography>
      </Combobox.ItemLabel>
      <Combobox.ItemIndicator class="item-indicator">
        <Icon icon="Checkmark" />
      </Combobox.ItemIndicator>
    </Combobox.Item>
  );
};

export const MachineTags = (props: MachineTagsProps) => {
  console.log("input", props.input);

  // options which are applied to all machines and cannot be interacted with
  const alwaysOptions = [{ value: "All", disabled: true }];

  const defaultValue = (props.defaultValue || []).map((value) => ({ value }));

  const [selectedOptions, setSelectedOptions] = createSignal<MachineTag[]>(sortedOptions(uniqueOptions([
    ...alwaysOptions,
    ...defaultValue,
  ])));

  const [availableOptions, setAvailableOptions] = createSignal<MachineTag[]>(
    sortedOptions([...alwaysOptions, ...defaultValue]),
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
      {...splitProps(props, ["defaultValue"])[1]}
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

        <Combobox.HiddenSelect {...props.input} multiple />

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
