import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ZookeeperService } from './zookeeper.service';
import { CreateZookeeperDto } from './dto/create-zookeeper.dto';
import { UpdateZookeeperDto } from './dto/update-zookeeper.dto';
import { Auth } from 'src/auth/decorators/auth.decorators';
import { Role } from 'src/common/enum/role.enum';
import { ActiveUser } from 'src/common/decorator/activeUser.decorator';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';

@Auth(Role.Zoo)
@Controller('zoo')
export class ZookeeperController {
  constructor(private readonly zookeeperService: ZookeeperService) {}

  @Post()
  create(@Body() createZookeeperDto: CreateZookeeperDto,@ActiveUser() user: RequestWithUser) {
    return this.zookeeperService.create(createZookeeperDto,user);
  }

  @Get()
  findAll() {
    return this.zookeeperService.findAll();
  }

  @Get(':id')
  findOne( @Param('id') id: number , @Body()  pack: object) {
    return this.zookeeperService.findOne(pack);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() updateZookeeperDto: UpdateZookeeperDto,
    @ActiveUser() user: RequestWithUser ) {
    return this.zookeeperService.update(id, updateZookeeperDto,user);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.zookeeperService.remove(id);
  }
}
