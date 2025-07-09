import { Component, createSignal, Match, Switch } from "solid-js";
import { RouteSectionProps, useNavigate } from "@solidjs/router";
import "./Onboarding.css";
import { Typography } from "@/src/components/Typography/Typography";
import { Button } from "@/src/components/Button/Button";
import { Divider } from "@/src/components/Divider/Divider";
import { Logo } from "@/src/components/Logo/Logo";
import { navigateToClan, selectClanFolder } from "@/src/hooks/clan";
import { activeClanURI } from "@/src/stores/clan";
import { createForm } from "@modular-forms/solid";
import { TextInput } from "@/src/components/Form/TextInput";
import { TextArea } from "@/src/components/Form/TextArea";
import { Fieldset } from "@/src/components/Form/Fieldset";

type State = "welcome" | "setup";

type SetupForm = {
  Name: string;
  Description: string;
};

export const Onboarding: Component<RouteSectionProps> = (props) => {
  const navigate = useNavigate();

  const activeURI = activeClanURI();
  if (activeURI) {
    // the user has already selected a clan, so we should navigate to it
    console.log("active clan detected, navigating to it", activeURI);
    navigateToClan(navigate, activeURI);
  }

  const selectFolder = async () => {
    const uri = await selectClanFolder();
    navigateToClan(navigate, uri);
  };

  const [state, setState] = createSignal<State>("setup");

  const [setupForm, { Form, Field, FieldArray }] = createForm<SetupForm>();

  return (
    <main id="welcome">
      <div class="background">
        <div class="layer-1" />
        <div class="layer-2" />
        <div class="layer-3" />
      </div>

      <div class="container">
        <Logo variant="Darknet" inverted={true} />

        <Switch>
          <Match when={state() === "welcome"}>
            <div class="welcome">
              <Typography
                hierarchy="headline"
                size="xxl"
                weight="bold"
                align="center"
                inverted={true}
              >
                Build your <br />
                own darknet
              </Typography>
              <Button hierarchy="secondary" onClick={() => setState("setup")}>
                Start building
              </Button>
              <div class="separator">
                <Divider orientation="horizontal" inverted={true} />
                <Typography
                  hierarchy="body"
                  size="s"
                  weight="medium"
                  inverted={true}
                  align="center"
                >
                  or
                </Typography>
                <Divider orientation="horizontal" inverted={true} />
              </div>
              <Button hierarchy="primary" ghost={true} onAction={selectFolder}>
                Select folder
              </Button>
            </div>
          </Match>

          <Match when={state() === "setup"}>
            <div class="setup">
              <div class="header">
                <Button
                  hierarchy="secondary"
                  ghost={true}
                  icon="ArrowLeft"
                  onClick={() => setState("welcome")}
                />
                <Typography hierarchy="headline" size="default" weight="bold">
                  Setup
                </Typography>
              </div>
              <Form>
                <Field name="Name">
                  {(field, props) =>
                    <Fieldset>
                      <TextInput
                        {...props}
                        label={field.name}
                        value={field.value}
                        required
                        orientation="horizontal"
                        input={{ placeholder: "Name your Clan" }}
                      />
                    </Fieldset>
                  }
                </Field>
                <Field name="Description">
                  {(field, props) =>
                    <Fieldset>
                      <TextArea
                        {...props}
                        label={field.name}
                        value={field.value}
                        required
                        orientation="horizontal"
                        input={{ rows: 4 }}
                      />
                    </Fieldset>
                  }
                </Field>

                <div class="form-controls">
                  <Button type="submit" hierarchy="primary" endIcon="ArrowRight">
                    Next
                  </Button>
                </div>
              </Form>
            </div>
          </Match>
        </Switch>

        <Logo variant="Clan" inverted={true} />
      </div>
    </main>
  );
};
