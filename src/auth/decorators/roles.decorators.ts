import { SetMetadata } from "@nestjs/common";
import { ROLES_KEY } from "../constants/roles_key";
import { Role } from "src/common/enum/role.enum";

export const Roles = (role: Role) => SetMetadata(ROLES_KEY, role);