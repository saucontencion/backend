import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ActiveUser } from 'src/common/decorator/activeUser.decorator';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';
import { AuthGuard } from 'src/auth/guard/auth/auth.guard';
import { ChatService } from './chat.service';
import { AddContactDto } from './dto/add-contact.dto';
import { SetConsentDto } from './dto/set-consent.dto';

@ApiTags('Chat')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('contacts')
  listContacts(@ActiveUser() user: RequestWithUser) {
    return this.chatService.listContacts(user.userId);
  }

  @Post('contacts')
  addContact(
    @ActiveUser() user: RequestWithUser,
    @Body() dto: AddContactDto,
  ) {
    return this.chatService.addContact(user.userId, dto.contactId);
  }

  @Patch('contacts/:contactId/block')
  block(
    @ActiveUser() user: RequestWithUser,
    @Param('contactId', ParseIntPipe) contactId: number,
  ) {
    return this.chatService.setBlocked(user.userId, contactId, true);
  }

  @Patch('contacts/:contactId/unblock')
  unblock(
    @ActiveUser() user: RequestWithUser,
    @Param('contactId', ParseIntPipe) contactId: number,
  ) {
    return this.chatService.setBlocked(user.userId, contactId, false);
  }

  @Get('consents')
  listConsents(@ActiveUser() user: RequestWithUser) {
    return this.chatService.listConsents(user.userId);
  }

  @Post('consents')
  setConsent(
    @ActiveUser() user: RequestWithUser,
    @Body() dto: SetConsentDto,
  ) {
    return this.chatService.setConsent(user.userId, dto.peerId, dto.granted);
  }
}
