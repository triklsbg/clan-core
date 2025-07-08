import { Component } from "solid-js";
import { RouteSectionProps } from "@solidjs/router";
import "./Onboarding.css";
import { Typography } from "@/src/components/Typography/Typography";
import { Button } from "@/src/components/Button/Button";
import { Divider } from "@/src/components/Divider/Divider";

import ClanLogo from "@/icons/clan-logo.svg";
import { Dynamic } from "solid-js/web";

export const Onboarding: Component<RouteSectionProps> = (props) => (
  <>
    <div id="background">
      <div class="layer-1" />
      <div class="layer-2" />
      <div class="layer-3" />
    </div>
    <main id="welcome">
      <div class="choose">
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
        <div class="controls">
          <Button hierarchy="secondary">Start building</Button>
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
          <Button hierarchy="primary" ghost={true}>
            Select folder
          </Button>
        </div>
        <Dynamic class="clan-logo" component={ClanLogo} />
      </div>
    </main>
  </>
);
