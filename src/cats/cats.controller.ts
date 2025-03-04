import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Auth } from '../auth/decorators/auth.decorators';
import { Role } from '../common/enum/role.enum';
import { ActiveUser } from '../common/decorator/activeUser.decorator';
import { RequestWithUser } from '../common/interfaces/requestWithUsers';
import { ApiBearerAuth, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';

@ApiUnauthorizedResponse({description: 'Unauthorized Bearer Auth',})
@ApiTags('Cats')
@ApiBearerAuth()
@Auth(Role.Zoo)
@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}
  
  @Post()
  create(@Body() createCatDto: CreateCatDto) {
    return this.catsService.create(createCatDto);
  }
  
  @ApiOperation({ summary: 'Obtener perfil (Requiere rol: user)' }) 
  @Get()
  findAll(@ActiveUser() user: RequestWithUser) {
    return this.catsService.findAll(user);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string, @ActiveUser() user: RequestWithUser) {
    return this.catsService.findOne(+id,user);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto, @ActiveUser() user: RequestWithUser) {
    return this.catsService.update(+id, updateCatDto, user);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.catsService.remove(+id);
  }
}
