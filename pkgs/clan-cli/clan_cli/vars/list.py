import argparse
import logging

from clan_cli.completions import add_dynamic_completer, complete_machines
from clan_lib.flake import require_flake
from clan_lib.machines.machines import Machine
from clan_cli.vars.generator import Generator
from clan_lib.vars.generate import get_generators

from .generator import Var

log = logging.getLogger(__name__)


def get_machine_vars(machine: Machine, single_machine_only: bool = False) -> list[Var]:
    """Get all vars for a machine.

    Args:
        machine: The machine to get vars for.
        single_machine_only: If True, only load generators for this specific machine,
            providing better performance when listing/getting vars for a single machine.
            If False (default), load generators from all machines in the flake to
            properly resolve dependencies, which is needed for some operations but
            slower with many machines.

    Returns:
        List of all vars for the machine with their current values and metadata.

    Note:
        When single_machine_only=True, dependency resolution across machines is not
        performed, which is fine for list/get operations that only display existing
        vars. Generation operations should use the default (False) to ensure proper
        dependency handling.
    """
    # TODO: We dont have machine level store / this granularity yet
    # We should move the store definition to the flake, as there can be only one store per clan
    pub_store = machine.public_vars_store
    sec_store = machine.secret_vars_store

    all_vars = []

    if single_machine_only:
        # Fast path: only load the specific machine's generators (used by list/get)
        generators = Generator.get_machine_generators([machine.name], machine.flake)
    else:
        # Full closure mode: load all machines for dependency resolution (default for compatibility)
        generators = get_generators(machines=[machine], full_closure=True)

    for generator in generators:
        for var in generator.files:
            if var.secret:
                var.store(sec_store)
            else:
                var.store(pub_store)
            var.generator(generator)
            all_vars.append(var)
    return all_vars


def stringify_vars(_vars: list[Var]) -> str:
    return "\n".join([str(var) for var in _vars])


def stringify_all_vars(machine: Machine) -> str:
    return stringify_vars(get_machine_vars(machine, single_machine_only=True))


def list_command(args: argparse.Namespace) -> None:
    flake = require_flake(args.flake)
    machine = Machine(name=args.machine, flake=flake)
    print(stringify_all_vars(machine))


def register_list_parser(parser: argparse.ArgumentParser) -> None:
    machines_arg = parser.add_argument(
        "machine",
        help="The machine to print vars for",
    )
    add_dynamic_completer(machines_arg, complete_machines)

    parser.set_defaults(func=list_command)
