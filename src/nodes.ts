import { Node, BatchNode } from "pocketflow";
import { callLlm } from "./utils/callLlm";
import { SharedStore } from "./types";

export class GenerateOutlineNode extends Node<SharedStore> {}

export class WriteContentNode extends BatchNode<SharedStore> {}

export class ApplyStyleNode extends Node<SharedStore> {}
