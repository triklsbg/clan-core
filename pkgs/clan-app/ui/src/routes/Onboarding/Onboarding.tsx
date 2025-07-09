import { Component } from "solid-js";
import { RouteSectionProps, useNavigate } from "@solidjs/router";
import "./Onboarding.css";
import { Typography } from "@/src/components/Typography/Typography";
import { Button } from "@/src/components/Button/Button";
import { Divider } from "@/src/components/Divider/Divider";
import { Logo } from "@/src/components/Logo/Logo";
import { navigateToClan, selectClanFolder } from "@/src/hooks/clan";
import { activeClanURI } from "@/src/stores/clan";

export const Onboarding: Component<RouteSectionProps> = (props) => {
  const navigate = useNavigate()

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

  return (
    <main id="welcome">
      <div class="background">
        <div class="layer-1" />
        <div class="layer-2" />
        <div class="layer-3" />
      </div>
      <div class="choose">
        <Logo variant="Darknet" inverted={true} />

        <div class="controls">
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
          <Button hierarchy="primary" ghost={true} onAction={selectFolder}>
            Select folder
          </Button>
        </div>
        <Logo variant="Clan" inverted={true} />
      </div>
    </main>
  );
};
