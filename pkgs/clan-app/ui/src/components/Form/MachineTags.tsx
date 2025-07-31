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
  name: string;
  input: ComponentProps<"select">;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  defaultValue?: string[];
};

// tags which are applied to all machines and cannot be removed
const staticOptions = [{ value: "all", disabled: true }];

const uniqueOptions = (options: MachineTag[]) => {
  const record: Record<string, MachineTag> = {};
  options.forEach((option) => {
    // we want to preserve the first one we encounter
    // this allows us to prefix the default All tag and set a disabled status later on
    record[option.value] = record[option.value] || option;
  });
  return Object.values(record);
};

const sortedOptions = (options: MachineTag[]) => {
  return options.sort((a, b) => {
    if (a.disabled && !b.disabled) return -1;
    return a.value.localeCompare(b.value);
  });
};

const sortedAndUniqueOptions = (options: MachineTag[]) =>
  sortedOptions(uniqueOptions(options));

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
  // convert default value into objects
  const defaultValue = (props.defaultValue || []).map((value) => ({ value }));

  const [selectedOptions, setSelectedOptions] = createSignal<MachineTag[]>(
    sortedAndUniqueOptions([...staticOptions, ...defaultValue]),
  );

  const [availableOptions, setAvailableOptions] = createSignal<MachineTag[]>(
    sortedAndUniqueOptions([...staticOptions, ...defaultValue]),
  );

  const _setSelectedOptions = (options: MachineTag[] | null) => {
    console.log("onChange called", options)
    if (options === null) setSelectedOptions([...staticOptions]);

    setSelectedOptions(
      sortedAndUniqueOptions([...staticOptions, ...(options || [])])
    );
  };

  const addSelectedOption = (option: MachineTag) => {
    console.log("Adding option", option)
    // ensure the new selected option exists in the list of available options
    setAvailableOptions(sortedAndUniqueOptions([...availableOptions(), option]));

    // update the selected options
    setSelectedOptions(sortedAndUniqueOptions([...selectedOptions(), option]));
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

  const onKeyDown = (event: KeyboardEvent) => {
    // react when enter is pressed inside of the text input
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();

      // get the current input value, exiting early if it's empty
      const input = event.currentTarget as HTMLInputElement;
      if (input.value === "") return;

      // add the input value to the selected options
      addSelectedOption({ value: input.value });

      // reset the input value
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
