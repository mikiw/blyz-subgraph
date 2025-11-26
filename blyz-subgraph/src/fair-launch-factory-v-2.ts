import { ethereum, log } from "@graphprotocol/graph-ts"
import {
  AddPairToken as AddPairTokenEvent,
  FallbackCalled as FallbackCalledEvent,
  FeesClaimed as FeesClaimedEvent,
  FeesCollected as FeesCollectedEvent,
  OwnershipTransferred as OwnershipTransferredEvent,
  Received as ReceivedEvent,
  SetBaseTokenURI as SetBaseTokenURIEvent,
  SetDeprecated as SetDeprecatedEvent,
  SetLaunchFee as SetLaunchFeeEvent,
  TokenLaunched as TokenLaunchedEvent
} from "../generated/FairLaunchFactoryV2/FairLaunchFactoryV2"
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
} from "../generated/schema"

export function handleAddPairToken(event: AddPairTokenEvent): void {
  let entity = new AddPairToken(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.newPairToken = event.params.newPairToken
  entity.support = event.params.support

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFallbackCalled(event: FallbackCalledEvent): void {
  let entity = new FallbackCalled(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.sender = event.params.sender
  entity.amount = event.params.amount
  entity.data = event.params.data

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFeesClaimed(event: FeesClaimedEvent): void {
  let entity = new FeesClaimed(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.recipient = event.params.recipient
  entity.tokenId = event.params.tokenId
  entity.amount0 = event.params.amount0
  entity.amount1 = event.params.amount1

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleFeesCollected(event: FeesCollectedEvent): void {
  let entity = new FeesCollected(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.tokenId = event.params.tokenId
  entity.creatorFee0 = event.params.creatorFee0
  entity.creatorFee1 = event.params.creatorFee1
  entity.protocolFee0 = event.params.protocolFee0
  entity.protocolFee1 = event.params.protocolFee1

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleOwnershipTransferred(
  event: OwnershipTransferredEvent
): void {
  let entity = new OwnershipTransferred(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.previousOwner = event.params.previousOwner
  entity.newOwner = event.params.newOwner

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleReceived(event: ReceivedEvent): void {
  // Some live events are malformed (param0 not an address), so guard before casting
  if (event.parameters.length < 2) {
    log.warning("Received event missing parameters, skipping tx {}", [
      event.transaction.hash.toHexString()
    ])
    return
  }

  let senderValue = event.parameters[0].value
  let amountValue = event.parameters[1].value

  if (senderValue.kind != ethereum.ValueKind.ADDRESS) {
    log.warning("Received event param0 is not an address, skipping tx {}", [
      event.transaction.hash.toHexString()
    ])
    return
  }

  // param1 should be numeric (amount)
  if (
    amountValue.kind != ethereum.ValueKind.UINT &&
    amountValue.kind != ethereum.ValueKind.INT
  ) {
    log.warning("Received event param1 is not a uint, skipping tx {}", [
      event.transaction.hash.toHexString()
    ])
    return
  }

  let entity = new Received(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.param0 = senderValue.toAddress()
  entity.param1 = amountValue.toBigInt()

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSetBaseTokenURI(event: SetBaseTokenURIEvent): void {
  let entity = new SetBaseTokenURI(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.newBaseTokenURI = event.params.newBaseTokenURI

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSetDeprecated(event: SetDeprecatedEvent): void {
  let entity = new SetDeprecated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.deprecated = event.params.deprecated

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleSetLaunchFee(event: SetLaunchFeeEvent): void {
  let entity = new SetLaunchFee(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.newLaunchFee = event.params.newLaunchFee

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleTokenLaunched(event: TokenLaunchedEvent): void {
  let entity = new TokenLaunched(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.token = event.params.token
  entity.creator = event.params.creator
  entity.poolId = event.params.poolId
  entity.tokenId = event.params.tokenId

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
