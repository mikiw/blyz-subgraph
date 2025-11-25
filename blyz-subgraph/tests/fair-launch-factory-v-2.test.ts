import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll
} from "matchstick-as/assembly/index"
import { Address, BigInt, Bytes } from "@graphprotocol/graph-ts"
import { AddPairToken } from "../generated/schema"
import { AddPairToken as AddPairTokenEvent } from "../generated/FairLaunchFactoryV2/FairLaunchFactoryV2"
import { handleAddPairToken } from "../src/fair-launch-factory-v-2"
import { createAddPairTokenEvent } from "./fair-launch-factory-v-2-utils"

// Tests structure (matchstick-as >=0.5.0)
// https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#tests-structure

describe("Describe entity assertions", () => {
  beforeAll(() => {
    let newPairToken = Address.fromString(
      "0x0000000000000000000000000000000000000001"
    )
    let support = "boolean Not implemented"
    let newAddPairTokenEvent = createAddPairTokenEvent(newPairToken, support)
    handleAddPairToken(newAddPairTokenEvent)
  })

  afterAll(() => {
    clearStore()
  })

  // For more test scenarios, see:
  // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#write-a-unit-test

  test("AddPairToken created and stored", () => {
    assert.entityCount("AddPairToken", 1)

    // 0xa16081f360e3847006db660bae1c6d1b2e17ec2a is the default address used in newMockEvent() function
    assert.fieldEquals(
      "AddPairToken",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "newPairToken",
      "0x0000000000000000000000000000000000000001"
    )
    assert.fieldEquals(
      "AddPairToken",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "support",
      "boolean Not implemented"
    )

    // More assert options:
    // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#asserts
  })
})
