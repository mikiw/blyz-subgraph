import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt, Bytes } from "@graphprotocol/graph-ts"
import {
  AddPairToken,
  FallbackCalled,
  FeesClaimed,
  FeesCollected,
  OwnershipTransferred,
  Received,
  SetBaseTokenURI,
  SetDeprecated,
  SetLaunchFee,
  TokenLaunched
} from "../generated/FairLaunchFactoryV2/FairLaunchFactoryV2"

export function createAddPairTokenEvent(
  newPairToken: Address,
  support: boolean
): AddPairToken {
  let addPairTokenEvent = changetype<AddPairToken>(newMockEvent())

  addPairTokenEvent.parameters = new Array()

  addPairTokenEvent.parameters.push(
    new ethereum.EventParam(
      "newPairToken",
      ethereum.Value.fromAddress(newPairToken)
    )
  )
  addPairTokenEvent.parameters.push(
    new ethereum.EventParam("support", ethereum.Value.fromBoolean(support))
  )

  return addPairTokenEvent
}

export function createFallbackCalledEvent(
  sender: Address,
  amount: BigInt,
  data: Bytes
): FallbackCalled {
  let fallbackCalledEvent = changetype<FallbackCalled>(newMockEvent())

  fallbackCalledEvent.parameters = new Array()

  fallbackCalledEvent.parameters.push(
    new ethereum.EventParam("sender", ethereum.Value.fromAddress(sender))
  )
  fallbackCalledEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )
  fallbackCalledEvent.parameters.push(
    new ethereum.EventParam("data", ethereum.Value.fromBytes(data))
  )

  return fallbackCalledEvent
}

export function createFeesClaimedEvent(
  recipient: Address,
  tokenId: BigInt,
  amount0: BigInt,
  amount1: BigInt
): FeesClaimed {
  let feesClaimedEvent = changetype<FeesClaimed>(newMockEvent())

  feesClaimedEvent.parameters = new Array()

  feesClaimedEvent.parameters.push(
    new ethereum.EventParam("recipient", ethereum.Value.fromAddress(recipient))
  )
  feesClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  feesClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "amount0",
      ethereum.Value.fromUnsignedBigInt(amount0)
    )
  )
  feesClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "amount1",
      ethereum.Value.fromUnsignedBigInt(amount1)
    )
  )

  return feesClaimedEvent
}

export function createFeesCollectedEvent(
  tokenId: BigInt,
  creatorFee0: BigInt,
  creatorFee1: BigInt,
  protocolFee0: BigInt,
  protocolFee1: BigInt
): FeesCollected {
  let feesCollectedEvent = changetype<FeesCollected>(newMockEvent())

  feesCollectedEvent.parameters = new Array()

  feesCollectedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  feesCollectedEvent.parameters.push(
    new ethereum.EventParam(
      "creatorFee0",
      ethereum.Value.fromUnsignedBigInt(creatorFee0)
    )
  )
  feesCollectedEvent.parameters.push(
    new ethereum.EventParam(
      "creatorFee1",
      ethereum.Value.fromUnsignedBigInt(creatorFee1)
    )
  )
  feesCollectedEvent.parameters.push(
    new ethereum.EventParam(
      "protocolFee0",
      ethereum.Value.fromUnsignedBigInt(protocolFee0)
    )
  )
  feesCollectedEvent.parameters.push(
    new ethereum.EventParam(
      "protocolFee1",
      ethereum.Value.fromUnsignedBigInt(protocolFee1)
    )
  )

  return feesCollectedEvent
}

export function createOwnershipTransferredEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferred {
  let ownershipTransferredEvent =
    changetype<OwnershipTransferred>(newMockEvent())

  ownershipTransferredEvent.parameters = new Array()

  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferredEvent
}

export function createReceivedEvent(param0: Address, param1: BigInt): Received {
  let receivedEvent = changetype<Received>(newMockEvent())

  receivedEvent.parameters = new Array()

  receivedEvent.parameters.push(
    new ethereum.EventParam("param0", ethereum.Value.fromAddress(param0))
  )
  receivedEvent.parameters.push(
    new ethereum.EventParam("param1", ethereum.Value.fromUnsignedBigInt(param1))
  )

  return receivedEvent
}

export function createSetBaseTokenURIEvent(
  newBaseTokenURI: string
): SetBaseTokenURI {
  let setBaseTokenUriEvent = changetype<SetBaseTokenURI>(newMockEvent())

  setBaseTokenUriEvent.parameters = new Array()

  setBaseTokenUriEvent.parameters.push(
    new ethereum.EventParam(
      "newBaseTokenURI",
      ethereum.Value.fromString(newBaseTokenURI)
    )
  )

  return setBaseTokenUriEvent
}

export function createSetDeprecatedEvent(deprecated: boolean): SetDeprecated {
  let setDeprecatedEvent = changetype<SetDeprecated>(newMockEvent())

  setDeprecatedEvent.parameters = new Array()

  setDeprecatedEvent.parameters.push(
    new ethereum.EventParam(
      "deprecated",
      ethereum.Value.fromBoolean(deprecated)
    )
  )

  return setDeprecatedEvent
}

export function createSetLaunchFeeEvent(newLaunchFee: BigInt): SetLaunchFee {
  let setLaunchFeeEvent = changetype<SetLaunchFee>(newMockEvent())

  setLaunchFeeEvent.parameters = new Array()

  setLaunchFeeEvent.parameters.push(
    new ethereum.EventParam(
      "newLaunchFee",
      ethereum.Value.fromUnsignedBigInt(newLaunchFee)
    )
  )

  return setLaunchFeeEvent
}

export function createTokenLaunchedEvent(
  token: Address,
  creator: Address,
  poolId: Bytes,
  tokenId: BigInt
): TokenLaunched {
  let tokenLaunchedEvent = changetype<TokenLaunched>(newMockEvent())

  tokenLaunchedEvent.parameters = new Array()

  tokenLaunchedEvent.parameters.push(
    new ethereum.EventParam("token", ethereum.Value.fromAddress(token))
  )
  tokenLaunchedEvent.parameters.push(
    new ethereum.EventParam("creator", ethereum.Value.fromAddress(creator))
  )
  tokenLaunchedEvent.parameters.push(
    new ethereum.EventParam("poolId", ethereum.Value.fromFixedBytes(poolId))
  )
  tokenLaunchedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )

  return tokenLaunchedEvent
}
