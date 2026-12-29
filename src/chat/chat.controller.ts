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
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';
import { AddContactDto } from './dto/add-contact.dto';
import { SetConsentDto } from './dto/set-consent.dto';

@ApiTags('Chat')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('chat')
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly chatGateway: ChatGateway,
  ) {}

  @Get('directory')
  listDirectory(@ActiveUser() user: RequestWithUser) {
    return this.chatService.listDirectory(user.userId);
  }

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
  async block(
    @ActiveUser() user: RequestWithUser,
    @Param('contactId', ParseIntPipe) contactId: number,
  ) {
    const result = await this.chatService.setBlocked(
      user.userId,
      contactId,
      true,
    );
    await this.chatGateway.refreshPresence();
    return result;
  }

  @Patch('contacts/:contactId/unblock')
  async unblock(
    @ActiveUser() user: RequestWithUser,
    @Param('contactId', ParseIntPipe) contactId: number,
  ) {
    const result = await this.chatService.setBlocked(
      user.userId,
      contactId,
      false,
    );
    await this.chatGateway.refreshPresence();
    return result;
  }

  @Get('consents')
  listConsents(@ActiveUser() user: RequestWithUser) {
    return this.chatService.listConsents(user.userId);
  }

  @Post('consents')
  async setConsent(
    @ActiveUser() user: RequestWithUser,
    @Body() dto: SetConsentDto,
  ) {
    const result = await this.chatService.setConsent(
      user.userId,
      dto.peerId,
      dto.granted,
    );
    await this.chatGateway.refreshPresence();
    return result;
  }
}
